const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// grains: [protein, price]. days: [L, R, s]. Return [p, d] for each day, or null when no mix fits.
function cheapestMix(grains, days) {
  grains.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const xs = [];
  const ys = [];
  for (const [x, y] of grains) {
    if (xs.length && xs[xs.length - 1] === x) continue;
    while (xs.length > 1) {
      const k = xs.length - 1;
      if ((xs[k] - xs[k - 1]) * (y - ys[k - 1]) > (ys[k] - ys[k - 1]) * (x - xs[k - 1])) break;
      xs.pop();
      ys.pop();
    }
    xs.push(x);
    ys.push(y);
  }
  const m = xs.length;
  return days.map(([L, R, s]) => {
    const low = Math.max(L, xs[0]);
    const high = Math.min(R, xs[m - 1]);
    if (low > high) return null;
    let lo = 0;
    let hi = m - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ys[mid + 1] - ys[mid] >= s * (xs[mid + 1] - xs[mid])) hi = mid;
      else lo = mid + 1;
    }
    const t = Math.min(Math.max(xs[lo], low), high);
    let a = 0;
    let b = m - 1;
    while (a < b) {
      const mid = (a + b + 1) >> 1;
      if (xs[mid] <= t) a = mid;
      else b = mid - 1;
    }
    let p = ys[a] - s * t;
    let d = 1;
    if (xs[a] < t) {
      d = xs[a + 1] - xs[a];
      p = (ys[a] - s * t) * d + (ys[a + 1] - ys[a]) * (t - xs[a]);
    }
    let u = Math.abs(p);
    let v = d;
    while (v !== 0) [u, v] = [v, u % v];
    return [p / u + 0, d / u];
  });
}

const n = data[0];
const q = data[1];
const grains = [];
for (let i = 0; i < n; i++) grains.push([data[2 + 2 * i], data[3 + 2 * i]]);
const days = [];
for (let j = 0; j < q; j++) days.push(data.slice(2 + 2 * n + 3 * j, 5 + 2 * n + 3 * j));
console.log(cheapestMix(grains, days).map((a) => (a === null ? "-1" : `${a[0]} ${a[1]}`)).join("\n"));
