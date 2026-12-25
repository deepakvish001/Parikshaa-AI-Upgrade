const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;
const TOP = 2000001;
const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
const fact = new Int32Array(TOP), invFact = new Int32Array(TOP);

function build() {
  fact[0] = 1;
  for (let i = 1; i < TOP; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[TOP - 1], out = 1;
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) out = mul(out, base);
    base = mul(base, base);
  }
  invFact[TOP - 1] = out;
  for (let i = TOP - 1; i > 0; i--) invFact[i - 1] = mul(invFact[i], i);
}

function totalJoy(n, k, m) {
  const top = n + k - 1, take = k + m - 1;
  if (take > top) return 0;
  return mul(mul(fact[top], invFact[take]), invFact[top - take]);
}

build();
const out = [];
for (let j = 0; j < data[0]; j++) out.push(totalJoy(data[1 + 3 * j], data[2 + 3 * j], data[3 + 3 * j]));
console.log(out.join("\n"));
