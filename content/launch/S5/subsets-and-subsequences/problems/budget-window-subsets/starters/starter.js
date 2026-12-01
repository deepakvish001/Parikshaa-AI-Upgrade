const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Lots 0 .. i - 1 are decided and total is the cost of the ones taken.
// Return how many ways to decide lots i .. n - 1 give a final total with low <= total <= high
// (the way that takes nothing at all is counted here; the main code must handle it).
function countWindow(prices, i, total, low, high) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
