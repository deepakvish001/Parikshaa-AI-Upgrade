const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const city = data[0];
const pin = parseInt(data[1], 10);
console.log("City: " + city);
console.log("PIN: " + pin);
