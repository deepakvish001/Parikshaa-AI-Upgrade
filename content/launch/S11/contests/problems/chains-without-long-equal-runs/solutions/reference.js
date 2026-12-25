const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

const times = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
function powerOf(base, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), base = times(base, base)) if (e % 2 === 1) r = times(r, base);
  return r;
}
function ntt(p, back) {
  const n = p.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j |= bit;
    if (i < j) {
      const t = p[i];
      p[i] = p[j];
      p[j] = t;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    let root = powerOf(3, (MOD - 1) / len);
    if (back) root = powerOf(root, MOD - 2);
    const w = new Int32Array(len / 2);
    w[0] = 1;
    for (let i = 1; i < len / 2; i++) w[i] = times(w[i - 1], root);
    for (let i = 0; i < n; i += len)
      for (let j = 0; j < len / 2; j++) {
        const u = p[i + j];
        const v = times(p[i + j + len / 2], w[j]);
        p[i + j] = (u + v) % MOD;
        p[i + j + len / 2] = (u - v + MOD) % MOD;
      }
  }
  if (back) {
    const inv = powerOf(n, MOD - 2);
    for (let i = 0; i < n; i++) p[i] = times(p[i], inv);
  }
}
// Return the number of chains of this length that are not weak, mod 998244353.
function countChains(length, c, a) {
  const size = length + 1;
  const raw = new Int32Array(size);
  raw[0] = 1;
  for (const x of a) {
    const step = x * (c + 1);
    for (let j = x; j < size; j += step) raw[j] -= 1;
    for (let j = step; j < size; j += step) raw[j] += 1;
  }
  const f = Int32Array.from(raw, (v) => ((v % MOD) + MOD) % MOD);
  let inverse = Int32Array.of(1);
  let have = 1;
  while (have < size) {
    have *= 2;
    const p = new Int32Array(2 * have);
    const q = new Int32Array(2 * have);
    p.set(f.subarray(0, have));
    q.set(inverse);
    ntt(p, false);
    ntt(q, false);
    for (let i = 0; i < 2 * have; i++) p[i] = times(q[i], (2 - times(p[i], q[i]) + MOD) % MOD);
    ntt(p, true);
    inverse = p.slice(0, have);
  }
  return inverse[length];
}

console.log(String(countChains(data[0], data[1], data.slice(3))));
