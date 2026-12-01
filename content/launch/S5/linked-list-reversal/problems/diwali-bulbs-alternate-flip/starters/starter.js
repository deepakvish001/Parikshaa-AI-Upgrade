const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the bulb after bulb i (0 = none). In groups of k from the front, flip group 1, keep group 2,
// flip group 3, and so on (a short last group follows its turn), by relinking. Return the new first bulb.
function flipAlternate(nxt, head, k) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
