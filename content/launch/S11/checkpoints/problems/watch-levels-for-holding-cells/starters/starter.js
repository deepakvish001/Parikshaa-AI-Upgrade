const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cost[i][t-1] is the cost of level t for cell i (0-based). Cells in corridors and limits are 1-based.
// corridors: [a, b, w]. limits: [a, b, d], meaning level a - level b <= d. Return the smallest cost, or -1.
function quietestPlan(n, k, cost, corridors, limits) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
