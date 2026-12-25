// all x, y >= 1 with p * x + q * y <= m: add (a * i + b) / c over 0 <= i < k, as a BigInt
function pairs(m, p, q) {
  let k = Math.floor(m / p), found = 0n;
  if (k === 0) return 0n;
  let a = p, b = m - p * k, c = q;
  while (true) {
    if (a >= c) {
      found += ((BigInt(k) * BigInt(k - 1)) / 2n) * BigInt(Math.floor(a / c));
      a %= c;
    }
    if (b >= c) {
      found += BigInt(k) * BigInt(Math.floor(b / c));
      b %= c;
    }
    const last = a * k + b;
    if (last < c) return found;
    k = Math.floor(last / c);
    b = last % c;
    [a, c] = [c, a];
  }
}

// Return the number of different ratios x : y with p * x + q * y <= n, as a BigInt.
function countRatios(n, p, q) {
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
  const small = new Int32Array(size + 1);
  for (let i = 1; i <= size; i++) small[i] = small[i - 1] + mu[i];
  const far = Math.floor(n / size);
  const big = new Float64Array(far + 1); // big[j] = mu(1) + ... + mu(n / j)
  for (let j = far; j >= 1; j--) {
    const x = Math.floor(n / j);
    let s = Math.floor(Math.sqrt(x));
    while (s * s > x) s--;
    while ((s + 1) * (s + 1) <= x) s++;
    let value = 1 + s * small[s];
    for (let v = 1; v <= s; v++) value -= mu[v] * Math.floor(x / v);
    for (let i = 2; i <= s; i++) value -= j * i <= far ? big[j * i] : small[Math.floor(x / i)];
    big[j] = value;
  }
  const limit = Math.floor(n / (p + q));
  let total = 0n, before = 0;
  for (let left = 1; left <= limit; ) {
    const m = Math.floor(n / left), right = Math.floor(n / m);
    const upto = right <= size ? small[right] : big[m];
    total += BigInt(upto - before) * pairs(m, p, q);
    before = upto;
    left = right + 1;
  }
  return total;
}

const [n, p, q] = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
console.log(countRatios(n, p, q).toString());
