const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const s = data.slice(2, 2 + n);
const need = k + 1;
let total = 0;
for (const v of s) total += v;

// Greedy parts with sweetness at least x; stops early once it has need parts.
function parts(x) {
  let cnt = 0, cur = 0;
  for (const v of s) {
    cur += v;
    if (cur >= x) {
      cnt++;
      cur = 0;
      if (cnt === need) return cnt;
    }
  }
  return cnt;
}

let lo = 1, hi = Math.floor(total / need), ans = 1;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (parts(mid) >= need) {
    ans = mid;
    lo = mid + 1;
  } else {
    hi = mid - 1;
  }
}
console.log(String(ans));
