const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Return, for every window of k hours in a row, from left to right, the 0-based index of its peak hour
// (the highest usage, the earliest hour on ties).
// Suggested: an Int32Array deque with head and tail, holding indices whose usage never rises from front to back.
function windowPeaks(u, k) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
