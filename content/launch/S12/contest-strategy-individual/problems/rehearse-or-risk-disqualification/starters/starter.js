const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function atMost(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function safeScore(m, k, bold, sure) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
