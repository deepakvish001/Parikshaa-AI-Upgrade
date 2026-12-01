const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the stop after stop i (0 = the depot, where the route ends); stops are 1..n.
// Return true if the route from head goes round forever, false if it reaches the depot.
function hasLoop(nxt, head) {
  // TODO: your code here
  return false;
}

// read the input, solve, print
