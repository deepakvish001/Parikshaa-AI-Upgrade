const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

// Return the smallest total price of k laddoos. Stall i sells its first laddoo for a[i] paise,
// and each next one there costs d[i] more than the one before. The total can pass 2^53: use BigInt.
// Suggested: a min-heap of [current price, stall] in an array.
function minCost(a, d, k) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
