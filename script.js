const apiKey = "a06bc0d026af45102d014ac5b5912949";
const searchBtn = document.getElementById("searchBtn");

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      alert("City not found");
      return;
    }

    document.getElementById("cityName").innerText = data.name;

    const today = new Date();
    document.getElementById("date").innerText = today.toDateString();

    document.getElementById("temperature").innerText = `${Math.round(data.main.temp)}°C`;
    document.getElementById("description").innerText = data.weather[0].description;
    document.getElementById("humidity").innerText = `${data.main.humidity}%`;
    document.getElementById("wind").innerText = `${data.wind.speed} km/h`;
    document.getElementById("feelsLike").innerText = `${Math.round(data.main.feels_like)}°C`;

    const iconCode = data.weather[0].icon;
    document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }
  catch (error) {
    alert("Something went wrong");
  }
}

searchBtn.addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  getWeather(city);
});

getWeather("Lahore");