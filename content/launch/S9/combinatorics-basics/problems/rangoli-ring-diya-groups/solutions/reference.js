const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;
const TOP = 1000001;
const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
const fact = new Int32Array(TOP), invFact = new Int32Array(TOP), inverse = new Int32Array(TOP);

function build() {
  fact[0] = fact[1] = invFact[0] = invFact[1] = inverse[1] = 1;
  for (let i = 2; i < TOP; i++) {
    inverse[i] = mul(MOD - Math.floor(MOD / i), inverse[MOD % i]);
    fact[i] = mul(fact[i - 1], i);
    invFact[i] = mul(invFact[i - 1], inverse[i]);
  }
}

function choose(a, b) {
  return b < 0 || b > a ? 0 : mul(mul(fact[a], invFact[b]), invFact[a - b]);
}

function countRings(n, m, b) {
  if (m === 0) return b === 0 ? 1 : 0;
  if (m === n) return b === 1 ? 1 : 0;
  if (b === 0) return 0;
  return mul(mul(mul(n, inverse[b]), choose(m - 1, b - 1)), choose(n - m - 1, b - 1));
}

build();
const out = [];
for (let j = 0; j < data[0]; j++) out.push(countRings(data[1 + 3 * j], data[2 + 3 * j], data[3 + 3 * j]));
console.log(out.join("\n"));
