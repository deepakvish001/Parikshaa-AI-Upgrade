const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(x, y) {
  return (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
}

function totalOpening(c) {
  let n = 0;
  for (const size of c) n += size;
  const fact = new Int32Array(n + 1);
  const inv = new Int32Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[n], e = MOD - 2, r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, base);
    base = mul(base, base);
    e >>= 1;
  }
  inv[n] = r;
  for (let i = n; i >= 1; i--) inv[i - 1] = mul(inv[i], i);
  const ways = new Int32Array(n + 1);
  const piece = new Int32Array(n + 1);
  ways[0] = 1;
  let top = 0;
  for (const size of c) {
    for (let d = 0; d <= size; d++) piece[d] = mul(mul(inv[d], inv[size - d]), inv[size - d]);
    for (let now = top + size; now >= 0; now--) {
      let value = 0;
      for (let d = Math.max(0, now - top); d <= size && d <= now; d++) value = (value + mul(ways[now - d], piece[d])) % MOD;
      ways[now] = value;
    }
    top += size;
  }
  let total = 0;
  for (let length = 1; length <= n; length++) {
    const rest = mul(fact[n - length], fact[n - length]);
    total = (total + mul(mul(fact[length], rest), ways[length])) % MOD;
  }
  return total;
}

console.log(totalOpening(data.slice(1)));
