const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// h is a flat array of rows * cols tile heights, row by row (tile (i, j) is h[i * cols + j]).
// Water flows between tiles that share a side, and leaves the roof over the outer edge.
// Return [total water units, number of tiles that hold water].
// JavaScript has no priority queue: write a small min-heap.
function trappedWater(h, rows, cols) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
