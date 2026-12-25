const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2) r = mul(r, b);
  return r;
}

function countCabinets(n, path) {
  const top = 2 * n + 2;
  const fact = new Int32Array(top);
  const inv = new Int32Array(top);
  fact[0] = 1;
  for (let i = 1; i < top; i++) fact[i] = mul(fact[i - 1], i);
  inv[top - 1] = power(fact[top - 1], M - 2);
  for (let i = top - 1; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const catalan = (m) => mul(mul(fact[2 * m], inv[m]), inv[m + 1]);
  let lo = 0, hi = n + 1, result = 1;
  for (let j = 0; j < path.length; j++) {
    const key = path[j];
    if (key <= lo || key >= hi) return 0;
    if (j + 1 === path.length) {
      result = mul(mul(result, catalan(key - lo - 1)), catalan(hi - key - 1));
    } else if (path[j + 1] < key) {
      result = mul(result, catalan(hi - key - 1));
      hi = key;
    } else {
      result = mul(result, catalan(key - lo - 1));
      lo = key;
    }
  }
  return result;
}

console.log(countCabinets(data[0], data.slice(2)));
