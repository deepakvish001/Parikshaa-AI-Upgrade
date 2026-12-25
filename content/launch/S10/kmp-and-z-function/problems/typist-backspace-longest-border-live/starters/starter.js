const keys = require("fs").readFileSync(0, "utf8").trim();

// Return one reading for every key.
function meterReadings(keys) {
  // TODO: your code here
  return new Array(keys.length).fill(0);
}

// read the input, solve, print
