const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// routes holds [u, v, t], queries holds [x, need], branches from 1. Return one day per query.
function firstDays(books, routes, queries) {
  // TODO: your code here
  return queries.map(() => -1);
}

// read the input, solve, print
