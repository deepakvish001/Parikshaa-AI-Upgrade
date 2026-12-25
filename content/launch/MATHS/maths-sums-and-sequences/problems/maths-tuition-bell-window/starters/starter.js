const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// how many rings happen at minutes <= x
function ringsUpTo(s, k, x) {
  if (x < s) return 0;
  return Math.floor((x - s) / k) + 1;
}

// the bell rings at s, s+k, s+2k, ... Return the rings in [low, high].
function countBells(s, k, low, high) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
