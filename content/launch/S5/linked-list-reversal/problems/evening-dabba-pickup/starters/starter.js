const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the stop after stop i on the morning route (0 = none). Turn every arrow around
// and return the new first stop.
function reverseRoute(nxt, head) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
