const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// steps holds [a, b, w]. Return the totals for the stations 3..n+2.
function unrelatedPassengers(n, steps) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
