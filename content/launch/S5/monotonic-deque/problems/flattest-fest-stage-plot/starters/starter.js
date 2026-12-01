const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// h: the grid of levels, row by row (h[r * m + c], digits 0..9).
// Return [spread, row, column]: the smallest max - min of any plot of a rows and b columns,
// and the top-left corner of the first such plot in reading order (rows and columns from 1).
function flattestPlot(h, n, m, a, b) {
  // TODO: your code here
  return [0, 0, 0];
}

// read the input, solve, print
