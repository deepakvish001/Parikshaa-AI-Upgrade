const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// run[i] is the runs of card i, nxt[i] the card after it (0 = none).
// Return the positions (1 = the head) of every card with exactly x runs.
function findAll(run, nxt, head, x) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
