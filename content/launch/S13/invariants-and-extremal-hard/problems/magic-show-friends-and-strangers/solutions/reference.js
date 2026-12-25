const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs is an array of [u, v], members are 1..n. Return the fewest friend pairs.
function fewestPairs(n, k, pairs) {
  const odd = new Uint8Array(n + 1);
  for (const [u, v] of pairs) {
    odd[u] ^= 1;
    odd[v] ^= 1;
  }
  const half = odd.reduce((sum, x) => sum + x, 0) / 2;
  const m = pairs.length;
  if (k % 4 === 2) return 0;
  if (k % 4 === 0) return m % 2;
  if (k % 4 === 3 || (m - half) % 2 === 0) return half;
  return half > 0 ? half + 1 : 3;
}

let at = 1;
const out = [];
for (let t = 0; t < data[0]; t++) {
  const [n, k, m] = data.slice(at, at + 3);
  at += 3;
  const pairs = [];
  for (let i = 0; i < m; i++, at += 2) pairs.push([data[at], data[at + 1]]);
  out.push(fewestPairs(n, k, pairs));
}
console.log(out.join("\n"));
