const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;

function path(base, length, cap) {
  const free = new Int32Array(cap);
  const used = new Int32Array(cap);
  free.set(base);
  let top = base.length;
  for (let step = 0; step < length; step++) {
    top = Math.min(cap, top + 1);
    for (let j = top - 1; j >= 0; j--) {
      const both = (free[j] + used[j]) % M;
      used[j] = j > 0 ? free[j - 1] : 0;
      free[j] = both;
    }
  }
  const out = new Int32Array(top);
  for (let j = 0; j < top; j++) out[j] = (free[j] + used[j]) % M;
  return out;
}

function countAssignments(n, bans) {
  const mul = (x, y) => {
    const quotient = Math.floor((x * y) / M);
    let r = (Math.imul(x, y) - Math.imul(quotient, M)) | 0;
    if (r < 0) r += M;
    if (r >= M) r -= M;
    return r;
  };
  const parent = Int32Array.from({ length: 2 * n }, (_, i) => i);
  const root = (v) => {
    while (parent[v] !== v) v = parent[v] = parent[parent[v]];
    return v;
  };
  for (const [x, y] of bans) {
    const a = root(x - 1);
    parent[a] = root(n + y - 1);
  }
  const nodes = new Int32Array(2 * n);
  const edges = new Int32Array(2 * n);
  for (let v = 0; v < 2 * n; v++) nodes[root(v)]++;
  for (const [x] of bans) edges[root(x - 1)]++;
  let ways = Int32Array.of(1);
  for (let r = 0; r < 2 * n; r++) {
    const e = edges[r];
    if (e === 0) continue;
    if (e < nodes[r]) {
      ways = path(ways, e, n + 1);
    } else {
      const skip = path(ways, e - 1, n + 1);
      const take = path(ways, e - 3, n + 1);
      ways = new Int32Array(Math.min(n + 1, Math.max(skip.length, take.length + 1)));
      for (let j = 0; j < ways.length; j++) {
        const a = j < skip.length ? skip[j] : 0;
        const b = j > 0 && j - 1 < take.length ? take[j - 1] : 0;
        ways[j] = (a + b) % M;
      }
    }
  }
  const fact = [1];
  for (let i = 1; i <= n; i++) fact.push(mul(fact[i - 1], i));
  let total = 0;
  for (let j = 0; j < ways.length; j++) {
    const term = mul(ways[j], fact[n - j]);
    total = (total + (j % 2 ? M - term : term)) % M;
  }
  return total;
}

const bans = [];
for (let i = 0; i < data[1]; i++) bans.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(String(countAssignments(data[0], bans)));
