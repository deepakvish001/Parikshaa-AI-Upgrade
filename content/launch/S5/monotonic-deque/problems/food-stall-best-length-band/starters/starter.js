const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Return the largest total profit of a stretch of days in a row that is at least L and at most R
// days long. p[0] is the profit of day 1 and can be negative.
// Suggested: prefix sums, and an Int32Array deque (head and tail) that keeps the smallest prefix sum
// among the allowed starts.
function bestStretch(p, L, R) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
