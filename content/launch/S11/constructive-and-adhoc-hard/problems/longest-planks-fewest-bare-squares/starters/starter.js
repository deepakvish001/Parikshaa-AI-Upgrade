const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the drawing as an array of n strings of length m.
function layPlanks(n, m, k) {
  // TODO: your code here
  return Array(n).fill(".".repeat(m));
}

// read the input, solve, print
