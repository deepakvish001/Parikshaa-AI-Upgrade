const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const city = data[0];                 // the city is already read
const pin = parseInt(data[1], 10);    // the PIN code is already read

// this runs, but gives a Wrong Answer: find and fix the bug
console.log("City: " + city);
console.log("PIN: " + city);
