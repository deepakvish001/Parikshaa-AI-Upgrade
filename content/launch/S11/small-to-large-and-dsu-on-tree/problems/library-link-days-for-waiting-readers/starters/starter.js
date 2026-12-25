const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// holding j: (hb[j], ht[j]); reader i: (rb[i], rt[i]); link of day d: (a[d-1], b[d-1]).
function servedDays(n, hb, ht, rb, rt, a, b) {
  // TODO: your code here
  return rb.map(() => -1);
}

// read the input, solve, print
