const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// Return the least total for a track after tree 1, 2, ..., n - 1.
function trackCosts(n, k, a) {
  // TODO: your code here
  return new Array(n - 1).fill(0);
}

// read the input, solve, print
