const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// jobs: [l, r] pairs; the stove burns during [l, r).
// Return [total minutes the stove burned, number of times it was lit].
function stoveReport(jobs) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
