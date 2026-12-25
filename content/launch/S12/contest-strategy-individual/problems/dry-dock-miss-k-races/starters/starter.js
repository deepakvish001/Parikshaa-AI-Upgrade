const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const clampTo = (x, a, b) => (x < a ? a : x > b ? b : x);

function bestFinal(start, low, high, k, delta) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
