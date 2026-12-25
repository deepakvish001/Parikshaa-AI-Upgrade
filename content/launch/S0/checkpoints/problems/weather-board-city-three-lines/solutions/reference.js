const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const city = data[0];   // the city name is already read
const temp = Number(data[1]);   // the temperature is already read
const hum = Number(data[2]);   // the humidity is already read

console.log("== " + city + " ==");
console.log("Temp: " + temp + " C");
console.log("Humidity: " + hum + "%");
