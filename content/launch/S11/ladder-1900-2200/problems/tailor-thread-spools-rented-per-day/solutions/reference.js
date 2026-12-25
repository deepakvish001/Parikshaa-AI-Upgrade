const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minRent(n, k, col) {
  const prv = new Int32Array(n + 2), nxt = new Int32Array(n + 2).fill(n + 1);
  const seen = new Int32Array(n + 1);
  let old = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    const p = seen[col[i - 1]];
    prv[i] = p;
    if (p) nxt[p] = i;
    seen[col[i - 1]] = i;
    old[i] = old[i - 1] + (p ? i - p : 0);
  }
  let left = 1, right = 0, cost = 0, now;
  function move(l, r) {
    while (left > l) { left--; if (nxt[left] <= right) cost += nxt[left] - left; }
    while (right < r) { right++; if (prv[right] >= left) cost += right - prv[right]; }
    while (left < l) { if (nxt[left] <= right) cost -= nxt[left] - left; left++; }
    while (right > r) { if (prv[right] >= left) cost -= right - prv[right]; right--; }
  }
  function fill(lo, hi, first, last) {
    if (lo > hi) return;
    const mid = (lo + hi) >> 1;
    let at = first, best = 1e18;
    for (let j = first; j <= Math.min(last, mid - 1); j++) {
      move(j + 1, mid);
      if (old[j] + cost < best) {
        best = old[j] + cost;
        at = j;
      }
    }
    now[mid] = best;
    fill(lo, mid - 1, first, at);
    fill(mid + 1, hi, at, last);
  }
  for (let day = 2; day <= k; day++) {
    now = new Array(n + 1).fill(1e18);
    fill(day, n, day - 1, n - 1);
    old = now;
  }
  return old[n];
}

const [n, k] = data;
console.log(String(minRent(n, k, data.slice(2))));
