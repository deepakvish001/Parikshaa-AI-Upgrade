const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// boss[i] and size[i] for smiths i = 1..n (boss[1] is 0). Return the n answers.
function longestRuns(n, boss, size) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
