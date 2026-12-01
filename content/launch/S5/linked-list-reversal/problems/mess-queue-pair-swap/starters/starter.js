const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the student behind student i (0 = none); slot n + 1 is spare and you may use it as a dummy
// node in front of the head. Swap each pair (1st and 2nd, 3rd and 4th, ...) by relinking and
// return the new head. A last student without a partner stays where he is.
function swapPairs(nxt, n, head) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
