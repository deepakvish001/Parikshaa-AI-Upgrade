const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}
let fact, inverse;
function build(limit) {
  fact = new Int32Array(limit + 1).fill(1);
  inverse = new Int32Array(limit + 1).fill(1);
  for (let i = 1; i <= limit; i++) fact[i] = mul(fact[i - 1], i);
  let result = 1;
  let base = fact[limit];
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2), base = mul(base, base))
    if (e % 2 === 1) result = mul(result, base);
  inverse[limit] = result;
  for (let i = limit; i > 0; i--) inverse[i - 1] = mul(inverse[i], i);
}
function countOrders(h, p, q) {
  if (q < h || h + p - q < 0) return 0;
  const steps = p + q;
  const choose = (k) => (k < 0 ? 0 : mul(mul(fact[steps], inverse[k]), inverse[steps - k]));
  return (choose(q - h) - choose(q - h - 1) + MOD) % MOD;
}

const t = data[0];
let limit = 0;
for (let d = 0; d < t; d++) limit = Math.max(limit, data[2 + 3 * d] + data[3 + 3 * d]);
build(limit);
const out = [];
for (let d = 0; d < t; d++) out.push(countOrders(data[1 + 3 * d], data[2 + 3 * d], data[3 + 3 * d]));
console.log(out.join("\n"));
