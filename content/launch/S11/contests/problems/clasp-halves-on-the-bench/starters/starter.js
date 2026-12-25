const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// half[0..n-1]; orders[i] = [l, r], positions from 1. Return q answers.
function claspCounts(n, half, q, orders) {
  // TODO: your code here
  return new Array(q).fill(0);
}

// read the input, solve, print
