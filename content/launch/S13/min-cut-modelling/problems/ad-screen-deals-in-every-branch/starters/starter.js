const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and cost[i] for i = 1..n (parent[1] = 0), deals: [v, u, p]. Return an array of n profits.
function bestBranches(n, parent, cost, deals) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
