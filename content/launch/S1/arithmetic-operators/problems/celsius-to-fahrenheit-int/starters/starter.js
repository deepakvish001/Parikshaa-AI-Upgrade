const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = Number(data[0]);   // the temperature in Celsius is already read

// yahan likho: change c to Fahrenheit with F = C * 9 / 5 + 32 and print it
