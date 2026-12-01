const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Dishes 0 .. i - 1 are decided and cur holds the taken ones; total is their cost.
// Skip dish i first, then take it. At i === prices.length, push one line "count p1 p2 ..." onto lines.
// Return how many thalis of this call have a total of at most budget.
function listThalis(prices, i, cur, total, budget, lines) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
