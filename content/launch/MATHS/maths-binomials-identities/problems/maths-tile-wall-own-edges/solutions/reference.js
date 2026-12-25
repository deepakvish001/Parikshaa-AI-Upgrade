const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 1000000007;
function mul(a, b) {
  return (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
}

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b);
    b = mul(b, b);
    e = Math.floor(e / 2);
  }
  return r;
}

// left[i] and right[i] are the edge numbers of row i (index 0 is 0).
function wallTile(n, k, left, right) {
  if (k === 0) return left[n];
  if (k === n) return right[n];
  const fact = new Array(n + 1).fill(1);
  const inv = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  inv[n] = power(fact[n], M - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => (b < 0 || b > a ? 0 : mul(mul(fact[a], inv[b]), inv[a - b]));
  let total = 0;
  for (let i = 1; i < n; i++) {
    total = (total + mul(choose(n - i - 1, k - 1), left[i]) + mul(choose(n - i - 1, k - i), right[i])) % M;
  }
  return total;
}

const n = data[0];
const k = data[1];
const left = [0, ...data.slice(2, 2 + n)];
const right = [0, ...data.slice(2 + n, 2 + 2 * n)];
console.log(String(wallTile(n, k, left, right)));
