const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the batter after batter i (0 = none). Reverse the first k batters by turning their
// arrows around (1 <= k <= length), join the old first batter to the rest, and return the new first batter.
function reverseFirstK(nxt, head, k) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
