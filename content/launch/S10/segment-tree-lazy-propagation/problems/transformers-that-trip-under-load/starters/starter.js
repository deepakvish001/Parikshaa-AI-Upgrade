const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// ops[i] = (t, l, r, x): t = 1 adds load x to transformers l..r, t = 2 replaces transformer l by one of capacity r.
function tripCounts(n, cap, ops) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
