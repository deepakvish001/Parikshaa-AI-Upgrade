const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i], b[i]: weighing and writing minutes of lot i+1. Return [minute, dropped lot].
function skipOne(a, b) {
  // TODO: your code here
  return [0, 1];
}

// read the input, solve, print
