const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return n answers, for the exchange at tower 1, 2, ..., n.
function repeaterCounts(n, R, links) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
