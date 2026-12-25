const MOD = 998244353;
// a * b % MOD without BigInt: the quotient from doubles, the remainder from the low 32 bits.
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

// c with s[m] = sum of c[j] * s[m-1-j] for all m >= c.length
function shortestRule(s) {
  let c = [];
  let old = [];
  let oldGap = 1;
  let oldAt = -1;
  for (let m = 0; m < s.length; m++) {
    let guess = 0;
    for (let j = 0; j < c.length; j++) guess = (guess + mul(c[j], s[m - 1 - j])) % MOD;
    const gap = (s[m] - guess + MOD) % MOD;
    if (gap === 0) continue;
    if (oldAt < 0) {
      c = new Array(m + 1).fill(0);
      oldAt = m;
      oldGap = gap;
      continue;
    }
    const f = mul(gap, power(oldGap, MOD - 2));
    const before = c.slice();
    const shift = m - oldAt - 1;
    while (c.length < shift + 1 + old.length) c.push(0);
    c[shift] = (c[shift] + f) % MOD;
    for (let j = 0; j < old.length; j++) c[shift + 1 + j] = (c[shift + 1 + j] + mul(MOD - f, old[j])) % MOD;
    if (m - before.length > oldAt - old.length) {
      old = before;
      oldAt = m;
      oldGap = gap;
    }
  }
  return c;
}

// all arrays have index 0 for the desk (with zeros) and 1..n for the stations
function expectedSeconds(t, a, x, b, y) {
  const n = t.length - 1;
  const inv = t.map((_, i) => (i ? power(x[i] + y[i], MOD - 2) : 0));
  const toA = x.map((v, i) => mul(v, inv[i]));
  const toB = y.map((v, i) => mul(v, inv[i]));
  let now = t.slice(); // expected seconds at the place after m moves, for every start
  let later = new Array(n + 1).fill(0);
  const s = [];
  for (let m = 0; m < 2 * n; m++) {
    s.push(now[1]);
    for (let i = 1; i <= n; i++) later[i] = (mul(toA[i], now[a[i]]) + mul(toB[i], now[b[i]])) % MOD;
    [now, later] = [later, now];
  }
  const c = shortestRule(s);
  // the sum of all s[m] is N(1) / Q(1) with Q = 1 - c[0] z - c[1] z^2 - ...
  let left = 1;
  let top = 0;
  for (let j = 0; j < c.length; j++) {
    top = (top + mul(left, s[c.length - 1 - j])) % MOD;
    left = (left - c[j] + MOD) % MOD;
  }
  return mul(top, power(left, MOD - 2));
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const lists = [[0], [0], [0], [0], [0]];
for (let i = 1; i <= 5 * data[0]; i++) lists[(i - 1) % 5].push(data[i]);
console.log(expectedSeconds(...lists));
