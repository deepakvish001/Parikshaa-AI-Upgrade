const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Request i arrives at minute arrive[i] and needs need[i] minutes of work.
// The clerk may pause a request at any moment and switch to another one.
// Return the smallest possible sum of the finishing minutes of all requests.
// JavaScript has no priority queue: write a small min-heap.
function smallestTotal(arrive, need) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
