const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] = [kind, a, b] with domes from 1. Return n totals.
function receivedTotals(n, events) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
