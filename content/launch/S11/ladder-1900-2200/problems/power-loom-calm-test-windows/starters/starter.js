const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// v[1..n] are the vibrations, queries holds [l, r, x]. Return one answer a query.
function calmWindows(n, v, queries) {
  // TODO: your code here
  return queries.map(() => 0);
}

// read the input, solve, print
