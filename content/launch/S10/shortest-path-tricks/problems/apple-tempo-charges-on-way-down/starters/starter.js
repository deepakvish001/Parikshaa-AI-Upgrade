const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// height[0] is village 1. roads holds [u, v, len]. Return n values.
function leastCharge(n, capacity, height, roads) {
  // TODO: your code here
  return new Array(n).fill(-1);
}

// read the input, solve, print
