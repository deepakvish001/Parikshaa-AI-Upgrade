const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// nxt[i] is the board after board i (0 = an exit).
// Return [mu, lam]: boards before the loop and boards on the loop; with no loop, [boards on the trail, 0].
function tailAndLoop(nxt, s) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
