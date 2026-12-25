const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// checks[i] = [l, r], places from 1. Return one answer per check.
function countHeld(s, checks) {
  // TODO: your code here
  return new Array(checks.length).fill(0);
}

// read the input, solve, print
