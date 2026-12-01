const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Halwai i arrives on day arrive[i] and charges fee[i]. Hire exactly k of them.
// The cost is rent * (the latest arrival day among the hired) + (the sum of their fees).
// Return the smallest cost.
// JavaScript has no priority queue: write a small max-heap.
function leastCost(arrive, fee, k, rent) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
