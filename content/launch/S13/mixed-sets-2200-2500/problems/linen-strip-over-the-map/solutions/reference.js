const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstAtLeast(pre, value) {
  let lo = 0, hi = pre.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pre[mid] >= value) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

// p1 / q1 < p2 / q2, exactly
function smaller(p1, q1, p2, q2) {
  const s = p1 * q2, t = p2 * q1;
  if (Math.abs(s - t) > 1e6) return s < t;
  return BigInt(p1) * BigInt(q2) < BigInt(p2) * BigInt(q1);
}

// Return [p, q]: the square of the smallest width is p / q in lowest terms.
function narrowestStrip(n, W, x, y, g) {
  if (n === 1) return [0, 1];
  const chests = x.map((v, i) => [v, y[i], g[i]]).sort((s, t) => s[0] - t[0] || s[1] - t[1]);
  const m = (n * (n - 1)) / 2;
  const first = new Int32Array(m), second = new Int32Array(m), keys = new Float64Array(m);
  let k = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const dx = chests[j][0] - chests[i][0], dy = chests[j][1] - chests[i][1];
      // two different slopes differ by more than 1/2^22, so this whole number sorts them exactly
      const slope = dx ? Math.floor(((dy + 1001 * dx) * 4194304) / dx) : 2002 * 4194304;
      keys[k] = slope * 524288 + k;
      first[k] = i;
      second[k++] = j;
    }
  }
  keys.sort();
  const order = chests.map((_, i) => i), place = chests.map((_, i) => i);
  const pre = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + chests[i][2];
  let p = 1, q = 0;
  for (const key of keys) {
    const i = first[key % 524288], j = second[key % 524288];
    const a = place[i], b = place[j]; // b === a + 1
    const xi = chests[i][0], yi = chests[i][1];
    const dx = chests[j][0] - xi, dy = chests[j][1] - yi, length = dx * dx + dy * dy;
    const up = firstAtLeast(pre, pre[a] + W);
    const down = firstAtLeast(pre, pre[b + 1] - W + 1) - 1;
    for (const at of [up <= n ? up - 1 : -1, down]) {
      if (at < 0) continue;
      const other = chests[order[at]];
      const area = dx * (other[1] - yi) - dy * (other[0] - xi);
      if (smaller(area * area, length, p, q)) [p, q] = [area * area, length];
    }
    order[a] = j;
    order[b] = i;
    place[i] = b;
    place[j] = a;
    pre[b] = pre[a] + chests[j][2];
  }
  let d = p, r = q;
  while (r) [d, r] = [r, d % r];
  return [p / d, q / d];
}

const n = data[0], W = data[1];
const x = [], y = [], g = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 3 * i]);
  y.push(data[3 + 3 * i]);
  g.push(data[4 + 3 * i]);
}
console.log(narrowestStrip(n, W, x, y, g).join(" "));
