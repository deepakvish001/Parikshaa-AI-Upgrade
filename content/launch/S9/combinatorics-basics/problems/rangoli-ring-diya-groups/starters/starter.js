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
  // TODO: your code here
  return 0;
}

// read the input, solve, print
