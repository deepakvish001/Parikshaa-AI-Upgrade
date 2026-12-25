const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// poles are (x[i], y[i]). Return [total, best pole, its count].
function rightCorners(n, x, y) {
  // TODO: your code here
  return [0, 1, 0];
}

// read the input, solve, print
