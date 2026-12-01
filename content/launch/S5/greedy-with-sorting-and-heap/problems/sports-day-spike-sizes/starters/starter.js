const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Runner i can wear any pair with lo[i] <= size <= hi[i]. sizes[j] is the size of pair j.
// Each runner gets at most one pair, and each pair goes to at most one runner.
// Return the largest number of runners who get spikes.
// JavaScript has no priority queue: write a small min-heap.
function mostRunners(lo, hi, sizes) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
