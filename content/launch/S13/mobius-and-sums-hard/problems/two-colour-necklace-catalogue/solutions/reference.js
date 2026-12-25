const MOD = 1000000007;

// a * b modulo MOD for 0 <= a, b < MOD, without BigInt
function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function power(base, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), base = mul(base, base)) {
    if (e % 2 === 1) r = mul(r, base);
  }
  return r;
}

// Return the number of necklaces with 1..a red and 1..b blue beads, modulo MOD.
function countNecklaces(a, b) {
  const fact = new Float64Array(a + b + 1).fill(1);
  for (let i = 2; i <= a + b; i++) fact[i] = mul(fact[i - 1], i);
  const top = Math.max(a, b), most = Math.min(a, b);
  const under = new Float64Array(top + 1); // under[i] = 1 / i!
  under[top] = power(fact[top], MOD - 2);
  for (let i = top; i >= 1; i--) under[i - 1] = mul(under[i], i);
  const inverse = new Float64Array(top + 1);
  const weight = new Float64Array(top + 1);
  const ones = new Float64Array(top + 1);
  for (let i = 1; i <= top; i++) {
    inverse[i] = mul(under[i], fact[i - 1]);
    weight[i] = mul(under[i], inverse[i]);
    ones[i] = (ones[i - 1] + inverse[i]) % MOD;
  }
  const phi = new Int32Array(most + 1);
  for (let i = 0; i <= most; i++) phi[i] = i;
  for (let p = 2; p <= most; p++) {
    if (phi[p] !== p) continue;
    for (let j = p; j <= most; j += p) phi[j] -= phi[j] / p;
  }
  let total = 0;
  for (let g = 1; g <= most; g++) {
    const wide = Math.floor(a / g), y = Math.floor(b / g);
    let rows = 0;
    for (let x = 1; x <= wide; x++) rows += mul(fact[x + y], weight[x]);
    rows = (mul(rows % MOD, under[y]) - ones[wide] + MOD) % MOD;
    total = (total + mul(mul(phi[g], inverse[g]), rows)) % MOD;
  }
  return total;
}

const [a, b] = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
console.log(countNecklaces(a, b));
