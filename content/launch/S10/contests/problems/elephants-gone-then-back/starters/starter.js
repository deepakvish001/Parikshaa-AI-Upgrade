const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the visits of days 1..n; question k is (l[k], r[k]). Return q answers.
function goneAndBack(n, a, q, l, r) {
  // TODO: your code here
  return new Array(q).fill(0);
}

// read the input, solve, print
