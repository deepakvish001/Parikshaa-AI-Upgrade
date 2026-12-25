const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// fee and rate are for tractors 0..n-1. Return the array of counts.
function hoursWon(n, hours, fee, rate) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
