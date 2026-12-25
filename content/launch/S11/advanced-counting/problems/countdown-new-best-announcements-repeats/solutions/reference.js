const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// n ratings, exactly k shouts. Return the number of different orders modulo 1000000007.
function countOrders(n, k, rating) {
  const mod = 1000000007;
  const mul = (x, y) => (((x * (y >>> 16)) % mod) * 65536 + x * (y & 65535)) % mod;
  const fact = new Array(n + 1).fill(1);
  const inv = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  let r = 1, b = fact[n], e = mod - 2;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b);
    b = mul(b, b);
    e = Math.floor(e / 2);
  }
  inv[n] = r;
  for (let i = n; i >= 1; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, c) => (c > a ? 0 : mul(mul(fact[a], inv[c]), inv[a - c]));
  const sorted = rating.slice().sort((x, y) => y - x);
  const ways = new Array(k + 1).fill(0);
  ways[0] = 1;
  let placed = 0;
  for (let i = 0; i < n;) {
    let j = i;
    while (j < n && sorted[j] === sorted[i]) j++;
    const c = j - i;
    const front = choose(placed + c - 1, c - 1);
    const other = choose(placed + c - 1, c);
    placed += c;
    for (let s = Math.min(k, placed); s >= 1; s--) ways[s] = (mul(ways[s], other) + mul(ways[s - 1], front)) % mod;
    ways[0] = 0;
    i = j;
  }
  return ways[k];
}

console.log(String(countOrders(data[0], data[1], data.slice(2))));
