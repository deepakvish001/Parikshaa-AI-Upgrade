const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;
let fact, inv;

// a * b modulo MOD without losing digits
function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b);
    b = mul(b, b);
    e = Math.floor(e / 2);
  }
  return r;
}

function ways(r, c, x, y) {
  if (x < r || y < c) return 0;
  const down = x - r, right = y - c;
  return mul(mul(fact[down + right], inv[down]), inv[right]);
}

// Return the number of routes (modulo MOD) for every day [r1, c1, r2, c2].
function cartRoutes(h, w, days) {
  const n = h + w;
  fact = new Array(n + 1).fill(1);
  inv = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  inv[n] = power(fact[n], MOD - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const total = ways(1, 1, h, w);
  return days.map(([r1, c1, r2, c2]) => {
    const viaA = mul(ways(1, 1, r1, c1), ways(r1, c1, h, w));
    let result = (total - viaA + MOD) % MOD;
    if (r1 !== r2 || c1 !== c2) {
      const viaB = mul(ways(1, 1, r2, c2), ways(r2, c2, h, w));
      const ab = mul(mul(ways(1, 1, r1, c1), ways(r1, c1, r2, c2)), ways(r2, c2, h, w));
      const ba = mul(mul(ways(1, 1, r2, c2), ways(r2, c2, r1, c1)), ways(r1, c1, h, w));
      result = (result - viaB + MOD + ab + ba) % MOD;
    }
    return result;
  });
}

const [h, w, q] = data;
const days = [];
for (let d = 0; d < q; d++) days.push(data.slice(3 + 4 * d, 7 + 4 * d));
console.log(cartRoutes(h, w, days).join(" "));
