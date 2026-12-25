const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[0..n-1] are the minutes. Return the smallest total guard-minutes.
function leastGuard(n, k, t) {
  const s = Int32Array.from(t).sort();
  const p = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) p[i + 1] = p[i] + s[i];
  let prv = p.map((v, i) => v * i);
  let cur;
  const solve = (lo, hi, a, b) => {
    if (lo > hi) return;
    const mid = (lo + hi) >> 1;
    let cut = a;
    let best = Infinity;
    for (let j = a; j <= b && j < mid; j++) {
      const value = prv[j] + (p[mid] - p[j]) * (mid - j);
      if (value < best) { best = value; cut = j; }
    }
    cur[mid] = best;
    solve(lo, mid - 1, a, cut);
    solve(mid + 1, hi, cut, b);
  };
  for (let layer = 2; layer <= k; layer++) {
    cur = new Float64Array(n + 1);
    solve(layer, n, layer - 1, n - 1);
    prv = cur;
  }
  return prv[n];
}

console.log(String(leastGuard(data[0], data[1], data.slice(2))));
