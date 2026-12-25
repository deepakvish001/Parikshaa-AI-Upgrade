const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// island: corners [x, y] counter-clockwise; boats: points [x, y]. Return the number of boats, or -1.
function fewestLamps(island, boats) {
  const n = island.length;
  const X = island.map((p) => p[0]);
  const Y = island.map((p) => p[1]);
  const gx = X[0] + X[Math.floor(n / 3)] + X[Math.floor((2 * n) / 3)];
  const gy = Y[0] + Y[Math.floor(n / 3)] + Y[Math.floor((2 * n) / 3)];
  const WX = X.map((x) => 3 * x - gx);
  const WY = Y.map((y) => 3 * y - gy);
  const half = (x, y) => {
    const c = WX[0] * y - WY[0] * x;
    return c > 0 || (c === 0 && WX[0] * x + WY[0] * y > 0) ? 0 : 1;
  };
  const size = 2 * n + 1;
  const reach = new Int32Array(size);
  for (const [px, py] of boats) {
    const sea = (k) => {
      k %= n;
      const j = (k + 1) % n;
      return (X[j] - X[k]) * (py - Y[k]) - (Y[j] - Y[k]) * (px - X[k]) < 0;
    };
    let s;
    if (sea(0)) s = 0;
    else if (sea(n - 1)) s = n - 1;
    else {
      let lo = 1;
      let hi = n - 2;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if ((X[mid] - X[0]) * (py - Y[0]) - (Y[mid] - Y[0]) * (px - X[0]) >= 0) lo = mid;
        else hi = mid - 1;
      }
      if (!sea(lo)) continue;
      s = lo;
    }
    const dx = gx - 3 * px;
    const dy = gy - 3 * py;
    const hd = half(dx, dy);
    let lo = 0;
    let hi = n - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      const hm = half(WX[mid], WY[mid]);
      if (hm < hd || (hm === hd && WX[mid] * dy - WY[mid] * dx >= 0)) lo = mid;
      else hi = mid - 1;
    }
    const h = lo;
    lo = 1;
    hi = (s - h + n) % n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sea(h + mid)) hi = mid;
      else lo = mid + 1;
    }
    const first = (h + lo) % n;
    lo = 0;
    hi = ((h - s + n) % n) - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (sea(s + mid)) lo = mid;
      else hi = mid - 1;
    }
    const len = ((s + lo - first + n) % n) + 1;
    reach[first] = Math.max(reach[first], first + len);
    reach[first + n] = Math.max(reach[first + n], Math.min(first + n + len, 2 * n));
    if (first + len > n) reach[0] = Math.max(reach[0], first + len - n);
  }
  let far = 0;
  for (let i = 0; i < size; i++) {
    far = Math.max(far, i, reach[i]);
    reach[i] = Math.min(far, 2 * n);
  }
  const jump = [reach];
  for (let level = 1; 1 << level <= 2 * n; level++) {
    const last = jump[level - 1];
    const next = new Int32Array(size);
    for (let i = 0; i < size; i++) next[i] = last[last[i]];
    jump.push(next);
  }
  let best = -1;
  for (let start = 0; start < n; start++) {
    let cur = start;
    let used = 0;
    const goal = start + n;
    for (let level = jump.length - 1; level >= 0; level--) {
      if (jump[level][cur] < goal) {
        cur = jump[level][cur];
        used += 1 << level;
      }
    }
    if (reach[cur] >= goal && (best < 0 || used + 1 < best)) best = used + 1;
  }
  return best;
}

const n = data[0];
const m = data[1];
const pts = [];
for (let i = 0; i < n + m; i++) pts.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(fewestLamps(pts.slice(0, n), pts.slice(n)));
