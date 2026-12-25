const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the ropes tied when platform 1, 2, ..., n is first reached.
function ropesSeen(n, left, right) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
