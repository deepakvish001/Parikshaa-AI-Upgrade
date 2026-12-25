const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[0..n-1] are the readings; question k covers days l[k]..r[k], counted from 1. Return q lengths.
function steadyStretch(n, d, h, q, l, r) {
  // TODO: your code here
  return new Array(q).fill(1);
}

// read the input, solve, print
