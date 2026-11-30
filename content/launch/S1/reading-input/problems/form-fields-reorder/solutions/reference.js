const lines = require("fs").readFileSync(0, "utf8").split("\n");
const city = lines[0].trim();
const pin = Number(lines[1]);
const name = lines[2].trim();
console.log(name + ", " + city + " - " + pin);
