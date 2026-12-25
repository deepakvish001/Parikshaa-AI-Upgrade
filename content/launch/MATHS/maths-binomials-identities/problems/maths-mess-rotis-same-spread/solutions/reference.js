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

// l holds the n minimum amounts. Return the number of ways modulo 1000000007.
function rotiPlans(n, S, c, l) {
  let left = S;
  for (const v of l) left -= v;
  if (left < 0 || left > n * c) return 0;
  const size = n + left + 1;
  const fact = new Array(size).fill(1);
  const inv = new Array(size).fill(1);
  for (let i = 1; i < size; i++) fact[i] = mul(fact[i - 1], i);
  inv[size - 1] = power(fact[size - 1], M - 2);
  for (let i = size - 1; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => mul(mul(fact[a], inv[b]), inv[a - b]);
  let total = 0;
  const top = Math.min(n, Math.floor(left / (c + 1)));
  for (let j = 0; j <= top; j++) {
    const rest = left - j * (c + 1);
    const term = mul(choose(n, j), choose(rest + n - 1, n - 1));
    total = (total + (j % 2 ? M - term : term)) % M;
  }
  return total;
}

const [n, S, c] = data;
console.log(String(rotiPlans(n, S, c, data.slice(3, 3 + n))));
