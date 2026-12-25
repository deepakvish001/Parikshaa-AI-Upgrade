const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// lo[i] <= h[i + 1] - h[i] <= hi[i] (0-indexed). Return [work, heights].
function bedPlan(a, lo, hi) {
  // TODO: your code here
  return [0, []];
}

// read the input, solve, print
