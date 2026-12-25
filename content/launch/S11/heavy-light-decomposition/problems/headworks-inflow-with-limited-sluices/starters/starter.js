const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// parent[v] for v = 2..n, spring and cap for v = 1..n. Each query is [1, v, x], [2, v, x] or [3, v, 0].
function sluiceOutflow(n, parent, spring, cap, queries) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
