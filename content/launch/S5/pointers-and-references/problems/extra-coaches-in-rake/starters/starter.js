const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the coach behind coach i (0 = none). Couple the new coach c right behind coach x,
// or right behind the engine when x == 0. Return the coach that is now first.
function insertAfter(nxt, head, x, c) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
