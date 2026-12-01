const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return an array: for every diya i, the number of steps clockwise to the first diya
// that is strictly taller than h[i], or -1 if there is none. Use a stack of indices.
function stepsToTaller(h) {
  // TODO: your code here
  return new Array(h.length).fill(0);
}

// read the input, solve, print
