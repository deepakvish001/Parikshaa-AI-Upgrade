const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function countRings(n, pairs) {
  const fact = new Int32Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  const degree = new Int32Array(n + 1);
  const boss = Int32Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Int32Array(n + 1).fill(1);
  const root = (x) => {
    while (boss[x] !== x) x = boss[x];
    return x;
  };
  let total = 0;
  const walk = (at, used, chains) => {
    if (at === pairs.length) {
      const term = mul(mul(n, fact[n - used - 1]), 1 << chains);
      total = (total + (used % 2 ? MOD - term : term)) % MOD;
      return;
    }
    walk(at + 1, used, chains);
    const [u, v] = pairs[at];
    if (degree[u] === 2 || degree[v] === 2) return;
    let a = root(u);
    let b = root(v);
    if (a === b) {
      if (size[a] === n) total = (total + (n % 2 === 0 ? 2 * n : MOD - 2 * n)) % MOD;
      return;
    }
    if (size[a] < size[b]) [a, b] = [b, a];
    const joined = chains + 1 - (degree[u] > 0 ? 1 : 0) - (degree[v] > 0 ? 1 : 0);
    boss[b] = a;
    size[a] += size[b];
    degree[u]++;
    degree[v]++;
    walk(at + 1, used + 1, joined);
    degree[u]--;
    degree[v]--;
    size[a] -= size[b];
    boss[b] = b;
  };
  walk(0, 0, 0);
  return total;
}

const [n, m] = data;
const pairs = [];
for (let i = 0; i < m; i++) pairs.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(countRings(n, pairs));
