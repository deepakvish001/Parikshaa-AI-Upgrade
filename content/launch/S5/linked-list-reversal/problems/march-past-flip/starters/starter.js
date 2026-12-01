const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the student after student i (0 = none); slot n + 1 is spare and you may use it as a dummy
// node in front of the head. Reverse positions l..r (1-based) by relinking and return the new head.
function reverseBetween(nxt, n, head, l, r) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
