const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Stalls 0..i-1 are decided and need footfall is still missing to reach S.
// Return how many ways to choose shows among stalls i..n-1, no two neighbours.
function countWays(i, need) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
