const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Return the length of the shortest run of markers in a row whose highest and lowest heights
// differ by at least d, or -1 if no run is steep.
// Suggested: two pointers, with one Int32Array deque for the highest and one for the lowest height.
function shortestSteep(h, d) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
