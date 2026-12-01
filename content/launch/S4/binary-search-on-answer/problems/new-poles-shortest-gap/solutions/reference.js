const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const gaps = [];
let mx = 0;
for (let i = 0; i + 1 < n; i++) {
  const g = data[3 + i] - data[2 + i];
  gaps.push(g);
  if (g > mx) mx = g;
}

// New poles so that no gap is longer than x; stops early once the count passes k.
function need(x) {
  let c = 0;
  for (const g of gaps) {
    c += Math.floor((g - 1) / x);
    if (c > k) return c;
  }
  return c;
}

let lo = 1, hi = mx, ans = mx;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (need(mid) <= k) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
console.log(String(ans));
