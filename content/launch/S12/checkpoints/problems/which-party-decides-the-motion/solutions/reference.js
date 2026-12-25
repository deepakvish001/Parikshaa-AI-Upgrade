const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

// a * b % MOD without leaving the exact range of numbers.
function times(a, b) {
  return ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e >>= 1, b = times(b, b)) if (e & 1) r = times(r, b);
  return r;
}

function decideChances(t, w, c) {
  const share = power(100, MOD - 2);
  const n = w.length;
  let sure = 0;
  let total = 0;
  let top = 0;
  for (let i = 0; i < n; i++) {
    total += w[i];
    if (c[i] === 100) sure += w[i];
  }
  const table = new Int32Array(total + 1);
  const rest = new Int32Array(total + 1);
  table[0] = 1;
  for (let i = 0; i < n; i++) {
    if (c[i] === 100) continue;
    const yes = times(c[i], share);
    const no = (1 - yes + MOD) % MOD;
    top += w[i];
    for (let s = top; s >= 0; s--) table[s] = (times(table[s], no) + (s >= w[i] ? times(table[s - w[i]], yes) : 0)) % MOD;
  }
  const gap = t - sure;
  const out = [];
  for (let i = 0; i < n; i++) {
    let sum = 0;
    if (c[i] === 100) {
      for (let s = Math.max(gap, 0); s < gap + w[i] && s <= total; s++) sum = (sum + table[s]) % MOD;
    } else {
      const yes = times(c[i], share);
      const back = power((1 - yes + MOD) % MOD, MOD - 2);
      for (let s = 0; s < gap; s++) {
        const old = table[s] - (s >= w[i] ? times(yes, rest[s - w[i]]) : 0);
        rest[s] = times((old + MOD) % MOD, back);
        if (s >= gap - w[i]) sum = (sum + rest[s]) % MOD;
      }
    }
    out.push(sum);
  }
  return out;
}

const n = data[0];
const w = [];
const c = [];
for (let i = 0; i < n; i++) {
  w.push(data[2 + 2 * i]);
  c.push(data[3 + 2 * i]);
}
console.log(decideChances(data[1], w, c).join(" "));
