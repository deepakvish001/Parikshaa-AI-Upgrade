const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;
const mul = (a, b) => ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;

// Return the expected number of picks modulo 998244353.
function expectedPicks(n, w, h) {
  const order = [...w.keys()].sort((a, b) => w[b] - w[a]);
  const heights = [...new Set(h)].sort((a, b) => b - a);
  const rank = new Map(heights.map((y, i) => [y, i + 1]));
  const size = heights.length;
  const tree = new Int32Array(size + 1);
  const inv = [0, 1];
  for (let x = 2; x <= n; x++) inv.push(MOD - mul(Math.floor(MOD / x), inv[MOD % x]));
  let total = 0;
  for (let first = 0, last = 0; first < n; first = last) {
    for (; last < n && w[order[last]] === w[order[first]]; last++)
      for (let at = rank.get(h[order[last]]); at <= size; at += at & -at) tree[at]++;
    for (let p = first; p < last; p++) {
      let cover = 0;
      for (let at = rank.get(h[order[p]]); at > 0; at &= at - 1) cover += tree[at];
      total = (total + inv[cover]) % MOD;
    }
  }
  return total;
}

const n = data[0];
const w = [];
const h = [];
for (let i = 0; i < n; i++) {
  w.push(data[1 + 2 * i]);
  h.push(data[2 + 2 * i]);
}
console.log(String(expectedPicks(n, w, h)));
