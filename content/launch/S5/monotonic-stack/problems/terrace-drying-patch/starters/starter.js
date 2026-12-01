const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// grid is an array of n strings of length m; '.' is a free tile, '#' is blocked.
// Return the area of the largest rectangle made only of free tiles (0 if there is none).
// Build column heights row by row, and solve each row as a histogram with a stack.
function largestFreeRectangle(grid) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
