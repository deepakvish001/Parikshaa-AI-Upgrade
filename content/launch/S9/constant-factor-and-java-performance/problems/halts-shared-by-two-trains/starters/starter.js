const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// halts[i] is the list of stations of train i + 1. Return the answers of the questions.
function sharedHalts(halts, x, y) {
  // TODO: your code here
  return new Array(x.length).fill(0);
}

// read the input, solve, print
