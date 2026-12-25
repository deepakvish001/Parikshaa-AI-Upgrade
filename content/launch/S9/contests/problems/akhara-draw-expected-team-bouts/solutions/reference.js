const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
const power = (b, e) => {
  let out = 1;
  for (; e > 0; e >>= 1, b = mul(b, b)) if (e & 1) out = mul(out, b);
  return out;
};
// q pairs of ranks l[i]..r[i] in a draw of 2^n wrestlers. Return the q answers modulo 998244353.
function expectedBouts(n, q, l, r) {
  const size = 1 << n;
  const fact = new Int32Array(size + 1), back = new Int32Array(size + 1);
  fact[0] = 1;
  for (let i = 1; i <= size; i++) fact[i] = mul(fact[i - 1], i);
  back[size] = power(fact[size], MOD - 2);
  for (let i = size; i > 0; i--) back[i - 1] = mul(back[i], i);
  const choose = (a, b) => (b < 0 || b > a ? 0 : mul(mul(fact[a], back[b]), back[a - b]));
  const over = [];
  for (let k = 0; k < n; k++) over.push(power(choose(size - 1, (1 << k) - 1), MOD - 2));
  const out = [];
  for (let i = 0; i < q; i++) {
    let total = 0;
    for (let k = 0; k < n; k++) {
      const m = (1 << k) - 1;
      const ways = (choose(size - l[i] + 1, m + 1) - choose(size - r[i], m + 1) + MOD) % MOD;
      total = (total + mul(ways, over[k])) % MOD;
    }
    out.push(total);
  }
  return out;
}

const n = data[0], q = data[1];
const l = [], r = [];
for (let i = 0; i < q; i++) {
  l.push(data[2 + 2 * i]);
  r.push(data[3 + 2 * i]);
}
console.log(expectedBouts(n, q, l, r).join("\n"));
