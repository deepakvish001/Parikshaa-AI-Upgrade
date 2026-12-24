const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cables[i] is [a, b], falls holds the fallen towers in order. Return n numbers.
function lostAfter(n, cables, falls) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
