const P = 1000000007;

const INV2 = 500000004, INV3 = 333333336;

// a * b modulo P for 0 <= a, b < P, without passing 2^53
function mul(a, b) {
  return (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;
}

// 1 + 2 + ... + m, modulo P
function line(m) {
  return mul(mul(m, (m + 1) % P), INV2);
}

// Return the number of sub-crystals that are not enlarged, thinness at most n, modulo P.
function countSubCrystals(n) {
  const size = Math.min(n, Math.floor(0.5 * Math.pow(n, 2 / 3)) + 40);
  const sigma = new Float64Array(size + 1); // sums of divisors, then their prefix sums
  for (let i = 1; i <= size; i++) for (let j = i; j <= size; j += i) sigma[j] += i;
  for (let i = 1; i <= size; i++) sigma[i] = (sigma[i] + sigma[i - 1]) % P;
  const far = Math.floor(n / size);
  const big = new Float64Array(far + 1); // big[j]: the prefix sum of sigma up to n / j
  for (let j = 1; j <= far; j++) {
    const x = Math.floor(n / j);
    let s = 0, value = 0;
    while ((s + 1) * (s + 1) <= x) {
      s++;
      const q = Math.floor(x / s);
      value += line(q) + ((s * q) % P);
    }
    big[j] = ((value % P) + P - mul(line(s), s)) % P;
  }
  let cube = 1;
  while ((cube + 1) ** 3 <= n) cube++;
  const mu = new Int32Array(cube + 1);
  mu[1] = 1;
  for (let i = 1; i <= cube; i++) for (let j = 2 * i; j <= cube; j += i) mu[j] -= mu[i];
  let total = 0;
  for (let k = 1; k <= cube; k++) {
    if (mu[k] === 0) continue;
    const k3 = k * k * k, m = Math.floor(n / k3);
    let before = 0;
    for (let left = 1; left <= m; ) {
      const v = Math.floor(m / left), right = Math.floor(m / v);
      const upto = mul(mul(line(right), (2 * right + 1) % P), INV3);
      const inner = v <= size ? sigma[v] : big[k3 * left];
      total = (total + mu[k] * mul((upto - before + P) % P, inner) + P) % P;
      before = upto;
      left = right + 1;
    }
  }
  return total;
}

console.log(countSubCrystals(Number(require("fs").readFileSync(0, "utf8").trim())));
