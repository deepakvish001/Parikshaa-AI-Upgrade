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

function countRings(k, queries) {
  let top = 0;
  for (const n of queries) top = Math.max(top, n);
  const fact = new Int32Array(top + 1);
  const inv = new Int32Array(top + 1);
  const ways = new Int32Array(top + 1);
  fact[0] = 1;
  for (let i = 1; i <= top; i++) fact[i] = mul(fact[i - 1], i);
  inv[top] = power(fact[top], M - 2);
  for (let i = top; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  ways[0] = 1;
  let running = 0;
  for (let n = 1; n <= top; n++) {
    if (n >= k) running = (running + mul(ways[n - k], inv[n - k])) % M;
    ways[n] = mul(fact[n - 1], running);
  }
  return queries.map((n) => ways[n]);
}

console.log(countRings(data[1], data.slice(2)).join("\n"));
