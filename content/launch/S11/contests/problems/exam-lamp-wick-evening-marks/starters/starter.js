const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lo[i] and hi[i] limit x[i] - x[i-1] (index 0 is not used). Return [cost, marks].
function wickPlan(n, t, w, lo, hi) {
  // TODO: your code here
  return [0, new Array(n).fill(0)];
}

// read the input, solve, print
