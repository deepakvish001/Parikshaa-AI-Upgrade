const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const HALF = 1 << 17;
const top = new Float64Array(2 * HALF);
const extra = new Float64Array(2 * HALF);

function addRange(v, lo, hi, l, r, value) {
  if (r <= lo || hi <= l) return;
  if (l <= lo && hi <= r) {
    top[v] += value;
    extra[v] += value;
    return;
  }
  const mid = (lo + hi) >> 1;
  addRange(2 * v, lo, mid, l, r, value);
  addRange(2 * v + 1, mid, hi, l, r, value);
  top[v] = Math.max(top[2 * v], top[2 * v + 1]) + extra[v];
}
function highest(v, lo, hi, l, r) {
  if (r <= lo || hi <= l) return -Infinity;
  if (l <= lo && hi <= r) return top[v];
  const mid = (lo + hi) >> 1;
  return Math.max(highest(2 * v, lo, mid, l, r), highest(2 * v + 1, mid, hi, l, r)) + extra[v];
}
function place(at, value) {
  let x = HALF + at;
  top[x] = value;
  for (x >>= 1; x; x >>= 1) top[x] = Math.max(top[2 * x], top[2 * x + 1]) + extra[x];
}
// need[s] and worth[s] for kinds s from 1; seen[0..n-1]. Return [score, days].
function bestDays(n, L, C, need, worth, seen) {
  const scale = 262144;
  top.fill(-Infinity);
  extra.fill(0);
  const places = need.map(() => [0]);
  let best = 0;
  for (let i = 1; i <= n; i++) {
    const s = seen[i - 1];
    place(i - 1, best - C * scale - 1);
    const at = places[s];
    at.push(i);
    const have = at.length - 2;
    const k = need[s];
    if (k <= have + 1) addRange(1, 0, HALF, at[have + 1 - k], at[have + 2 - k], worth[s] * scale);
    if (k <= have) addRange(1, 0, HALF, at[have - k], at[have + 1 - k], -worth[s] * scale);
    best = highest(1, 0, HALF, Math.max(0, i - L), i);
  }
  const score = Math.floor((best + scale - 1) / scale);
  return [score, score * scale - best];
}

const [n, m, L, C] = data;
const need = [0, ...data.slice(4, 4 + m)];
const worth = [0, ...data.slice(4 + m, 4 + 2 * m)];
console.log(bestDays(n, L, C, need, worth, data.slice(4 + 2 * m)).join(" "));
