const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = (1n << 61n) - 1n;
const BASE = 131542391n;

function windows(s, w) {
  const n = s.length;
  const h = [0n];
  let top = 1n;
  for (let i = 0; i < n + w; i++) h.push((h[i] * BASE + BigInt(s.charCodeAt(i % n))) % MOD);
  for (let i = 0; i < w; i++) top = (top * BASE) % MOD;
  const out = [];
  for (let i = 0; i < n; i++) out.push((h[i + w] - ((h[i] * top) % MOD) + MOD) % MOD);
  return out;
}

function firstMatch(a, b, w) {
  const n = a.length;
  const m = b.length;
  let g = n;
  for (let y = m; y; ) [g, y] = [y, g % y];
  const step = m / g;
  let [r0, r1, t0, t1] = [step, (n / g) % step, 0, 1];
  while (r1) {
    const q = Math.floor(r0 / r1);
    [r0, r1, t0, t1] = [r1, r0 - q * r1, t1, t0 - q * t1];
  }
  const inverse = BigInt(((t0 % step) + step) % step);
  const keyOf = (i) => Number((BigInt(Math.floor(i / g)) * inverse) % BigInt(step));
  const keys = new Map();
  windows(b, w).forEach((h, j) => {
    const group = `${h},${j % g}`;
    if (!keys.has(group)) keys.set(group, []);
    keys.get(group).push(keyOf(j));
  });
  for (const list of keys.values()) list.sort((x, y) => x - y);
  let best = -1;
  windows(a, w).forEach((h, i) => {
    const found = keys.get(`${h},${i % g}`);
    if (!found) return;
    const u = keyOf(i);
    let lo = 0;
    let hi = found.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (found[mid] < u) lo = mid + 1;
      else hi = mid;
    }
    const t = i + n * ((found[lo % found.length] - u + step) % step);
    if (best < 0 || t < best) best = t;
  });
  return best;
}

console.log(String(firstMatch(data[3], data[4], Number(data[2]))));
