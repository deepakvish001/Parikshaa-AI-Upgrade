const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Return the roll numbers (1-based) of the k students whose houses h[i] are closest to the
// stop T, closest first; on equal distance the smaller roll number comes first.
// Suggested: a max-heap of size k in an array, with [distance, roll] pairs.
function closestK(h, T, k) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
