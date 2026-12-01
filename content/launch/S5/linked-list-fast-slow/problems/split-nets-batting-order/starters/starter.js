const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the player after player i (0 = none); players are 1..n.
// Cut the order after the first half (it gets the extra player when n is odd); return the first player of the second half, or 0.
function splitHalves(nxt, head) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
