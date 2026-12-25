const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// helper functions, if you need them

// walk, cost, low, high are 1-indexed. Return the times of stations 1..n.
function arrivalTimes(n, walk, cost, low, high) {
  // TODO: your code here
  return new Array(n).fill(-1);
}

// read the input, solve, print
