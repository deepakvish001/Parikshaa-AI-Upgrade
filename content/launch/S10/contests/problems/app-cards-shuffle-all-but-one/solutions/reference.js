const text = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// {r, m} (BigInt): t % m == r, or only t == r when m == 0n; null has no night up to T.
function merge(a, b, T) {
  if (a === null || b === null) return null;
  if (a.m === 0n) return (b.m === 0n ? a.r === b.r : a.r % b.m === b.r) ? a : null;
  if (b.m === 0n) return b.r % a.m === a.r ? b : null;
  let g = a.m;
  let h = b.m;
  while (h !== 0n) [g, h] = [h, g % h];
  if ((b.r - a.r) % g !== 0n) return null;
  const step = b.m / g;
  let u = (a.m / g) % step;
  let v = step;
  let x0 = 1n;
  let x1 = 0n;
  while (v !== 0n) {
    const q = u / v;
    [u, v] = [v, u - q * v];
    [x0, x1] = [x1, x0 - q * x1];
  }
  let k = (((b.r - a.r) / g) * x0) % step;
  if (k < 0n) k += step;
  const x = a.r + k * a.m;
  if (x > T) return null;
  const period = a.m * step;
  return { r: x, m: period <= T ? period : 0n };
}
function firstNight(n, k, T, p, start, want) {
  const cycle = new Int32Array(n).fill(-1);
  const place = new Int32Array(n);
  const length = [];
  for (let i = 0; i < n; i++) {
    if (cycle[i] >= 0) continue;
    let c = 0;
    for (let x = i; cycle[x] < 0; x = p[x] - 1) {
      cycle[x] = length.length;
      place[x] = c++;
    }
    length.push(c);
  }
  const cards = new Array(k).fill(null);
  const suffix = new Array(k + 1).fill(null);
  for (let j = 0; j < k; j++) {
    const s = start[j] - 1;
    const w = want[j] - 1;
    if (cycle[s] !== cycle[w]) continue;
    const len = length[cycle[s]];
    const r = BigInt((place[w] - place[s] + len) % len);
    if (r <= T) cards[j] = { r, m: BigInt(len) <= T ? BigInt(len) : 0n };
  }
  suffix[k] = { r: 0n, m: 1n };
  for (let j = k - 1; j >= 0; j--) suffix[j] = merge(cards[j], suffix[j + 1], T);
  let before = { r: 0n, m: 1n };
  let best = -1n;
  for (let j = 0; j < k; j++) {
    const rest = merge(before, suffix[j + 1], T);
    if (rest !== null && (best < 0n || rest.r < best)) best = rest.r;
    before = merge(before, cards[j], T);
  }
  return best;
}

const n = Number(text[0]);
const k = Number(text[1]);
const p = text.slice(3, 3 + n).map(Number);
const start = [];
const want = [];
for (let j = 0; j < k; j++) {
  start.push(Number(text[3 + n + 2 * j]));
  want.push(Number(text[4 + n + 2 * j]));
}
console.log(String(firstNight(n, k, BigInt(text[2]), p, start, want)));
