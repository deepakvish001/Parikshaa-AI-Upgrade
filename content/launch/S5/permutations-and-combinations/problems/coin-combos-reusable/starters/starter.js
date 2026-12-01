const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// coins is sorted. cur holds the coins given so far (non-decreasing); left is what is still to pay.
// The next coin is coins[start] or a later one, and the same coin may be used again.
// When left === 0, push one line onto lines. Return how many combinations this call lists.
function findCombos(coins, start, left, cur, lines) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
