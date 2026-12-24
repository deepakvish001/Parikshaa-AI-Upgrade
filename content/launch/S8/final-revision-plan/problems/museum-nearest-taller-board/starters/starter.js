const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the 1-based number of the closest strictly taller board for every board, or -1.
function closestTaller(heights) {
  // TODO: your code here
  return heights.map(() => -1);
}

// read the input, solve, print
