const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the best frame length for every query [l, r] (1-based), 0 when there is none.
function evenFrames(a, queries) {
  // TODO: your code here
  return queries.map(() => 0);
}

// read the input, solve, print
