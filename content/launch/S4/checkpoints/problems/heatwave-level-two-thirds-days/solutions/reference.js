const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function possible(k, t, v) {
  let now = 0, old = 0, low = 0;
  for (let j = 0; j < t.length; j++) {
    now += t[j] >= v ? 1 : -2;
    if (j >= k) {
      old += t[j - k] >= v ? 1 : -2;
      low = Math.min(low, old);
    }
    if (j >= k - 1 && now >= low) return true;
  }
  return false;
}

function heatLevel(n, k, t) {
  let lo = 1, hi = 1000000;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (possible(k, t, mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

console.log(heatLevel(data[0], data[1], data.slice(2)));
