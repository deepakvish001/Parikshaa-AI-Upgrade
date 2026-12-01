const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// tm[i] is the time of packet i, nxt[i] the next packet on its route (0 = none). a and b are the first
// packets of routes A and B (0 = empty route). Relink them into one route by time (A first on equal
// times) and return its first packet.
function mergeRoutes(tm, nxt, a, b) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
