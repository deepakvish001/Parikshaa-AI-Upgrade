const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the runner after runner i (0 = none). Relink the list into L1, Ln, L2, Ln-1, ...
// in place. The first runner does not change.
function reorderLine(nxt, head) {
  // TODO: your code here
}

// read the input, solve, print
