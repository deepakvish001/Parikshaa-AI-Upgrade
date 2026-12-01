const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a[i] is the reading of day i + 1. For every window of k consecutive days, from the first to the
// last, return its lower median: the floor((k + 1) / 2)-th smallest reading in the window.
// JavaScript has no priority queue: write a small heap.
function windowMedians(a, k) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
