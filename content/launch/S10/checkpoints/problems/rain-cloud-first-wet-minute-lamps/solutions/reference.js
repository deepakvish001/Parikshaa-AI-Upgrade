const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cloud[i] = [x, y], counter-clockwise. Return the first wet minute of each lamp, or -1.
function firstWet(cloud, vx, vy, lamps) {
  const points = cloud.map(([x, y]) => [vx * y - vy * x, vx * x + vy * y]);
  points.sort((p, r) => p[0] - r[0] || p[1] - r[1]);
  const chain = (sign) => {
    const best = [];
    for (const p of points) {
      if (!best.length || best[best.length - 1][0] !== p[0]) best.push(p);
      else if (sign * p[1] < sign * best[best.length - 1][1]) best[best.length - 1] = p;
    }
    const hull = [];
    for (const p of best) {
      while (hull.length > 1) {
        const a = hull[hull.length - 2];
        const c = hull[hull.length - 1];
        if (sign * ((c[0] - a[0]) * (p[1] - a[1]) - (c[1] - a[1]) * (p[0] - a[0])) > 0) break;
        hull.pop();
      }
      hull.push(p);
    }
    return hull;
  };
  const cut = (hull, s) => {
    let lo = 0;
    let hi = hull.length - 2;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (hull[mid][0] <= s) lo = mid;
      else hi = mid - 1;
    }
    const [a, b] = hull[lo];
    const [c, d] = hull[lo + 1];
    return [b * (c - a) + (d - b) * (s - a), c - a];
  };
  const low = chain(1);
  const high = chain(-1);
  const speed = vx * vx + vy * vy;
  return lamps.map(([x, y]) => {
    const s = vx * y - vy * x;
    const u = vx * x + vy * y;
    if (s < low[0][0] || s > low[low.length - 1][0]) return -1;
    const [bottom, width] = cut(low, s);
    const [top, span] = cut(high, s);
    const first = Math.max(0, Math.ceil((u * span - top) / (speed * span)));
    const last = Math.floor((u * width - bottom) / (speed * width));
    return first <= last ? first : -1;
  });
}

const [n, q, vx, vy] = data;
const cloud = [];
for (let i = 0; i < n; i++) cloud.push([data[4 + 2 * i], data[5 + 2 * i]]);
const lamps = [];
for (let j = 0; j < q; j++) lamps.push([data[4 + 2 * n + 2 * j], data[5 + 2 * n + 2 * j]]);
console.log(firstWet(cloud, vx, vy, lamps).join("\n"));
