const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// best [limit, x] on the low bits 0..b for the codes a[l..r-1]
function solve(a, l, r, b, k) {
  if (b < 0) return [0, 0];
  if (k === 1) return [0, a[l] & (b >= 30 ? -1 : (2 << b) - 1)];
  const start = ((a[l] >> (b + 1)) << (b + 1)) | (1 << b);
  let lo = l;
  let hi = r;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < start) lo = mid + 1;
    else hi = mid;
  }
  const m = lo;
  let best = null;
  const offer = (limit, x) => {
    if (best === null || limit < best[0] || (limit === best[0] && x < best[1])) best = [limit, x];
  };
  if (k <= m - l) offer(...solve(a, l, m, b - 1, k));
  if (k <= r - m) {
    const p = solve(a, m, r, b - 1, k);
    offer(p[0], p[1] | (1 << b));
  }
  if (best === null) {
    const p = solve(a, m, r, b - 1, k - (m - l));
    offer(p[0] | (1 << b), p[1]);
    const q = solve(a, l, m, b - 1, k - (r - m));
    offer(q[0] | (1 << b), q[1] | (1 << b));
  }
  return best;
}

function softDial(n, k, a) {
  const sorted = Int32Array.from(a).sort();
  let top = -1;
  while (sorted[n - 1] >> (top + 1) > 0) top++;
  return solve(sorted, 0, n, top, k);
}

console.log(softDial(data[0], data[1], data.slice(2)).join(" "));
