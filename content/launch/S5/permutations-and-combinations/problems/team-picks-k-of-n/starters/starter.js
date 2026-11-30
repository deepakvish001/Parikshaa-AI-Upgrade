const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// cur holds the players picked so far, in increasing order; the next pick is start or later.
// When cur has k players, push one line onto lines. Stop a pick early if too few players are left.
// Return how many teams this call lists.
function pickTeams(n, k, start, cur, lines) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
