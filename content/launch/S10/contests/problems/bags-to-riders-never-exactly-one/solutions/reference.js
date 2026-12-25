const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 1000000007;

const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

function power(x, e) {
  let result = 1;
  while (e > 0) {
    if (e % 2) result = mul(result, x);
    x = mul(x, x);
    e = Math.floor(e / 2);
  }
  return result;
}

const inverseOf = [0, 1];
for (let x = 2; x < 200002; x++) inverseOf.push(mul(M - Math.floor(M / x), inverseOf[M % x]));

// Return the number of allowed plans modulo 1000000007.
function bagPlans(n, k) {
  let total = 0;
  let ways = 1;
  for (let i = 0; i <= Math.min(n, k); i++) {
    const term = mul(ways, power(k - i, n - i));
    total = (total + (i % 2 ? M - term : term)) % M;
    ways = mul(mul(mul(ways, k - i), n - i), inverseOf[i + 1]);
  }
  return total;
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(bagPlans(data[1 + 2 * i], data[2 + 2 * i]));
console.log(out.join("\n"));
