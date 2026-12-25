const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of good wiring plans for one telegram, modulo 1000000007.
function risingPlans(n, s, t) {
  const mod = 1000000007;
  const mul = (x, y) => (((x * (y >>> 16)) % mod) * 65536 + x * (y & 65535)) % mod;
  const power = (b, e) => {
    e = ((e % (mod - 1)) + (mod - 1)) % (mod - 1);
    let r = 1;
    b %= mod;
    while (e > 0) {
      if (e % 2 === 1) r = mul(r, b);
      b = mul(b, b);
      e = Math.floor(e / 2);
    }
    return r;
  };
  const m = t - s - 1;
  return mul(mul(power(n, n - 3 - m), power(n + 1, m - 1)), (2 * n + 2 + m) % mod);
}

const n = data[0], q = data[1];
const out = [];
for (let i = 0; i < q; i++) out.push(risingPlans(n, data[2 + 2 * i], data[3 + 2 * i]));
console.log(out.join("\n"));
