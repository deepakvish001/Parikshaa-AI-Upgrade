const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Return the smallest total cost of a roster in which every k nights in a row have at least one guard.
// c[0] is the cost of night 1.
// Suggested: best[i] = cost of night i + the smallest best among the k nights before it,
// with an Int32Array deque (head and tail) of nights whose best rises from front to back.
function cheapestRoster(c, k) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
