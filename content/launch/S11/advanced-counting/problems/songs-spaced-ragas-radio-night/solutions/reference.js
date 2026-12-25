const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// n songs, k groups, any d songs in a row differ. Return the number of plans modulo 1000000007.
function countPlans(n, k, d) {
  const mod = 1000000007;
  if (k > n) return 0;
  if (n < d) return k === n ? 1 : 0;
  if (k < d) return 0;
  const mul = (x, y) => (((x * (y >>> 16)) % mod) * 65536 + x * (y & 65535)) % mod;
  const power = (b, e) => {
    let r = 1;
    while (e > 0) {
      if (e % 2 === 1) r = mul(r, b);
      b = mul(b, b);
      e = Math.floor(e / 2);
    }
    return r;
  };
  const size = n - d + 1;
  const groups = k - d + 1;
  const fact = new Array(groups + 1).fill(1);
  const inv = new Array(groups + 1).fill(1);
  for (let i = 1; i <= groups; i++) fact[i] = mul(fact[i - 1], i);
  inv[groups] = power(fact[groups], mod - 2);
  for (let i = groups; i >= 1; i--) inv[i - 1] = mul(inv[i], i);
  let total = 0;
  for (let i = 0; i <= groups; i++) {
    const term = mul(mul(inv[i], inv[groups - i]), power(groups - i, size));
    total = (i % 2 === 1 ? total - term + mod : total + term) % mod;
  }
  return total;
}

console.log(String(countPlans(data[0], data[1], data[2])));
