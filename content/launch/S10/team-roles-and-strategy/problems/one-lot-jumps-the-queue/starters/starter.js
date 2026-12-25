const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i], c[i]: scale minutes and cut-off of lot i+1. Return [on-time count, moved lot or 0].
function jumpQueue(d, c) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
