const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Return, for every stretch of k matches in a row, from left to right, its lowest score.
// Suggested: an Int32Array deque with head and tail, holding indices whose scores rise from front to back.
function windowMins(s, k) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
