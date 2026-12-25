const MOD = 1000000007;

// a * b modulo MOD for 0 <= a, b < MOD, without BigInt
function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) {
    if (e % 2 === 1) r = mul(r, b);
  }
  return r;
}

// k is a BigInt. Return the sum of quiet turns over all patterns of length 1..n, modulo MOD.
function quietTurns(n, k) {
  const c = Number(k % BigInt(MOD));
  const back = power((c - 1 + MOD) % MOD, MOD - 2);
  const powers = (x) => (c === 1 ? x % MOD : mul((power(c, x + 1) - c + MOD) % MOD, back));
  const size = Math.min(n, Math.floor(Math.pow(n, 2 / 3)) + 1);
  const phi = new Int32Array(size + 1);
  for (let i = 0; i <= size; i++) phi[i] = i;
  for (let p = 2; p <= size; p++) {
    if (phi[p] !== p) continue;
    for (let j = p; j <= size; j += p) phi[j] -= phi[j] / p;
  }
  const small = new Float64Array(size + 1);
  for (let i = 1; i <= size; i++) small[i] = (small[i - 1] + phi[i]) % MOD;
  const far = Math.floor(n / size);
  const big = new Float64Array(far + 1); // big[j] = phi(1) + ... + phi(n / j), modulo MOD
  for (let j = far; j >= 1; j--) {
    const x = Math.floor(n / j);
    let s = Math.floor(Math.sqrt(x));
    while (s * s > x) s--;
    while ((s + 1) * (s + 1) <= x) s++;
    const even = x % 2 === 0 ? x / 2 : x;
    const odd = x % 2 === 0 ? x + 1 : (x + 1) / 2;
    let value = mul(even % MOD, odd % MOD) + s * small[s];
    for (let v = 1; v <= s; v++) value -= (phi[v] * Math.floor(x / v)) % MOD;
    for (let i = 2; i <= s; i++) value -= j * i <= far ? big[j * i] : small[Math.floor(x / i)];
    big[j] = ((value % MOD) + MOD) % MOD;
  }
  let total = 0, before = 0;
  for (let left = 1; left <= n; ) {
    const v = Math.floor(n / left), right = Math.floor(n / v);
    const upto = right <= size ? small[right] : big[v];
    total = (total + mul((upto - before + MOD) % MOD, powers(v))) % MOD;
    before = upto;
    left = right + 1;
  }
  return total;
}

const [n, k] = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);
console.log(quietTurns(Number(n), BigInt(k)));
