const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;
const mulmod = (a, b) => ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;
function countTeams(n, codes, cables) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of cables) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const v of near[u])
      if (v !== parent[u]) {
        parent[v] = u;
        order.push(v);
      }
  }
  const a = [0, ...codes];
  let top = 0;
  for (const x of codes) top = Math.max(top, x + 1);
  const mu = new Int32Array(top);
  const divisors = Array.from({ length: top }, () => []);
  mu[1] = 1;
  for (let d = 1; d < top; d++) {
    for (let x = 2 * d; x < top; x += d) mu[x] -= mu[d];
    if (mu[d]) for (let x = d; x < top; x += d) divisors[x].push(d);
  }
  const stations = Array.from({ length: top }, () => []);
  for (const u of order) for (const d of divisors[a[u]]) stations[d].push(u);
  const ways = new Array(n + 1).fill(1);
  let total = 0;
  for (let d = 1; d < top; d++) {
    const group = stations[d];
    for (const u of group) ways[u] = 1;
    let found = 0;
    for (let i = group.length - 1; i >= 0; i--) {
      const u = group[i];
      const p = parent[u];
      found = (found + ways[u]) % MOD;
      if (p && a[p] % d === 0) ways[p] = mulmod(ways[p], ways[u] + 1);
    }
    total = (total + mu[d] * found + MOD) % MOD;
  }
  return total;
}

const n = data[0];
const cables = [];
for (let i = 1 + n; i + 1 < data.length; i += 2) cables.push([data[i], data[i + 1]]);
console.log(String(countTeams(n, data.slice(1, 1 + n), cables)));
