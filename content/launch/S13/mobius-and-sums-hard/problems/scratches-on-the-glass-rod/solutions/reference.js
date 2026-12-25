const P = 998244353;

const INV2 = 499122177, INV3 = 332748118, INV6 = 166374059;

// a * b modulo P for 0 <= a, b < P, without passing 2^53
function mul(a, b) {
  return (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;
}

// 1 + 2 + ... + m
function line(m) {
  return mul(mul(m % P, (m + 1) % P), INV2);
}

// 1 + 4 + 9 + ... + m * m
function squares(m) {
  return mul(mul(line(m), (2 * m + 1) % P), INV3);
}

// the sum of b * d over b, d <= m with b + d > m
function pieces(m) {
  const side = line(m);
  const low = mul(mul(line(m - 1), line(m + 1)), INV6);
  return (mul(side, side) + P - low) % P;
}

// Return the sum of the fineness of all pieces, modulo P.
function sumOfFineness(n) {
  const size = Math.min(n, Math.floor(Math.pow(n, 2 / 3)) + 1);
  const mu = new Int32Array(size + 1).fill(1);
  const composite = new Uint8Array(size + 1);
  for (let v = 2; v <= size; v++) {
    if (composite[v]) continue;
    for (let j = v; j <= size; j += v) {
      composite[j] = 1;
      mu[j] = -mu[j];
    }
    for (let j = v * v; j <= size; j += v * v) mu[j] = 0;
  }
  const small = new Float64Array(size + 1); // small[i]: sum of mu(g) * g * g for g <= i
  for (let g = 1; g <= size; g++) small[g] = (small[g - 1] + mu[g] * ((g * g) % P) + P) % P;
  const far = Math.floor(n / size);
  const big = new Float64Array(far + 1); // big[j]: the same sum up to n / j
  for (let j = far; j >= 1; j--) {
    const x = Math.floor(n / j);
    let s = Math.floor(Math.sqrt(x));
    while (s * s > x) s--;
    while ((s + 1) * (s + 1) <= x) s++;
    let value = 1 + mul(squares(s), small[s]);
    for (let b = 1; b <= s; b++) {
      if (mu[b] !== 0) value -= mu[b] * mul((b * b) % P, squares(Math.floor(x / b)));
    }
    for (let i = 2; i <= s; i++) {
      value -= mul((i * i) % P, j * i <= far ? big[j * i] : small[Math.floor(x / i)]);
    }
    big[j] = ((value % P) + P) % P;
  }
  let total = 0, before = 0;
  for (let left = 1; left <= n; ) {
    const m = Math.floor(n / left), right = Math.floor(n / m);
    const upto = right <= size ? small[right] : big[m];
    total = (total + mul((upto - before + P) % P, pieces(m))) % P;
    before = upto;
    left = right + 1;
  }
  return total;
}

console.log(sumOfFineness(Number(require("fs").readFileSync(0, "utf8").trim())));
