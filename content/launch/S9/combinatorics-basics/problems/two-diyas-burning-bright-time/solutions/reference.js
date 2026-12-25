const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;
const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;

function totalBright(k, l, r) {
  const n = l.length;
  const fact = [1];
  for (let i = 1; i <= n; i++) fact.push(mul(fact[i - 1], i));
  const inv = new Array(n + 1);
  let base = fact[n], out = 1;
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) out = mul(out, base);
    base = mul(base, base);
  }
  inv[n] = out;
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => (b < 0 || b > a ? 0 : mul(mul(fact[a], inv[b]), inv[a - b]));
  const starts = Int32Array.from(l).sort(), ends = Int32Array.from(r).sort();
  let total = 0, burning = 0, last = 0, s = 0, e = 0;
  while (e < n) {
    const isStart = s < n && starts[s] < ends[e];
    const at = isStart ? starts[s++] : ends[e++];
    const ways = (choose(n, k) - choose(n - burning, k) - mul(burning, choose(n - burning, k - 1)) + 2 * MOD) % MOD;
    total = (total + mul(at - last, ways)) % MOD;
    burning += isStart ? 1 : -1;
    last = at;
  }
  return total;
}

const n = data[0];
const l = [], r = [];
for (let i = 0; i < n; i++) {
  l.push(data[2 + 2 * i]);
  r.push(data[3 + 2 * i]);
}
console.log(totalBright(data[1], l, r));
