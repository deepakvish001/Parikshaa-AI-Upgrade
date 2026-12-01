const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Return the new line: every card < x, then every card == x, then every card > x, each group in its
// old order. Fill cnt[0], cnt[1], cnt[2] with the sizes of the three groups.
function stableThreeWay(a, x, cnt) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
