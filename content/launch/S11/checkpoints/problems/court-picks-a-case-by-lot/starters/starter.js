const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// need[i] is the number of hearings of case i+1. Return n expected closing days.
function closingDays(n, need) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
