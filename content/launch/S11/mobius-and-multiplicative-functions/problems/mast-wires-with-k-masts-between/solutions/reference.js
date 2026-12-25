const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;
const mulmod = (a, b) => ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;
let s0 = null;
let s1 = null;
let s2 = null;

function build() {
  const L = 1000000;
  const mu = new Int32Array(L + 1);
  mu[1] = 1;
  for (let d = 1; d <= L; d++) for (let x = 2 * d; x <= L; x += d) mu[x] -= mu[d];
  s0 = new Int32Array(L + 1);
  s1 = new Int32Array(L + 1);
  s2 = new Int32Array(L + 1);
  for (let d = 1; d <= L; d++) {
    s0[d] = s0[d - 1] + mu[d];
    s1[d] = (s1[d - 1] + mu[d] * d + MOD) % MOD;
    s2[d] = (s2[d - 1] + mu[d] * mulmod(d, d) + MOD) % MOD;
  }
}
function countWires(n, m, k) {
  if (s0 === null) build();
  const g = k + 1;
  const axis = (n * Math.max(m - g, 0) + m * Math.max(n - g, 0)) % MOD;
  const a = Math.floor((n - 1) / g);
  const b = Math.floor((m - 1) / g);
  const end = Math.min(a, b);
  let slant = 0;
  for (let d = 1; d <= end; ) {
    const x = Math.floor(a / d);
    const y = Math.floor(b / d);
    const last = Math.min(Math.floor(a / x), Math.floor(b / y));
    const t = ((x * (x + 1)) / 2) % MOD;
    const u = ((y * (y + 1)) / 2) % MOD;
    const first = mulmod(mulmod((x * y) % MOD, n), m);
    const second = mulmod(g, (mulmod((x * n) % MOD, u) + mulmod((y * m) % MOD, t)) % MOD);
    const third = mulmod(mulmod(mulmod(g, g), t), u);
    slant += mulmod(first, (s0[last] - s0[d - 1] + MOD) % MOD);
    slant -= mulmod(second, (s1[last] - s1[d - 1] + MOD) % MOD);
    slant += mulmod(third, (s2[last] - s2[d - 1] + MOD) % MOD);
    slant = ((slant % MOD) + MOD) % MOD;
    d = last + 1;
  }
  return (axis + 2 * slant) % MOD;
}

for (let i = 0; i < data[0]; i++) console.log(String(countWires(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i])));
