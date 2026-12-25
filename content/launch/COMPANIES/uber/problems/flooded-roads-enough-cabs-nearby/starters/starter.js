const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// drivers[1..n], roads[i] = [a, b], closed = road numbers (1-based) in flood order, queries[i] = [u, k].
function lastSafe(n, drivers, roads, closed, queries) {
  // TODO: your code here
  return queries.map(() => -1);
}

// read the input, solve, print
