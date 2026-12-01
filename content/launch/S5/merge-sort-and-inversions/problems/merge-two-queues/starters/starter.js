const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Return the merged line as labels like "A1", "B2" (queue + 1-based place), shortest first.
// On equal heights the student from queue A goes first.
function mergeQueues(a, b) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
