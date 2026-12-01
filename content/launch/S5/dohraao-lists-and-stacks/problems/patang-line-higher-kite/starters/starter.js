const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w.length > 0).map(Number);

// nxt and h are 1-based arrays (index 0 unused); nxt[k] === 0 means kite k is the last one.
// Return an array of n numbers: for kite k, how many links ahead the first strictly higher kite
// is, or 0 if there is none.
function higherKiteGaps(head, nxt, h) {
  // TODO: your code here
  return new Array(h.length - 1).fill(0);
}

// read the input, solve, print
