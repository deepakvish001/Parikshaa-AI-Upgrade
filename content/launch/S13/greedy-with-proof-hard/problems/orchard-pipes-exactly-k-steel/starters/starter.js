const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pipes holds [u, v, c, s], plots are 1-based, s = 1 is steel. Return the n answers.
function leastCosts(n, pipes) {
  // TODO: your code here
  return new Array(n).fill(-1);
}

// read the input, solve, print
