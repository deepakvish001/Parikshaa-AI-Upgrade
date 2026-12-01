const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return an array: for every student i, how many students to the right i can see.
// i sees j (j > i) if everybody standing between them is strictly shorter than both.
// Use a stack of indices, going from right to left.
function countVisible(h) {
  // TODO: your code here
  return new Array(h.length).fill(0);
}

// read the input, solve, print
