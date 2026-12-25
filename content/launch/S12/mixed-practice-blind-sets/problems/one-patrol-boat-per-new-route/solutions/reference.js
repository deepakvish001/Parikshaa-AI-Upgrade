const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the treasury of island i + 1. Return a list of [score, sets].
function patrolReport(a, routes) {
  const mod = 1000000007n;
  const n = a.length;
  const root = Array.from({ length: n }, (_, i) => i);
  const low = a.slice();
  const many = new Array(n).fill(1);
  const ring = new Array(n).fill(false);
  const top = (x) => {
    while (root[x] !== x) {
      root[x] = root[root[x]];
      x = root[x];
    }
    return x;
  };
  const inverses = new Map();
  const inverse = (value) => {
    if (!inverses.has(value)) {
      let result = 1n, base = BigInt(value);
      for (let e = mod - 2n; e > 0n; e >>= 1n) {
        if (e & 1n) result = (result * base) % mod;
        base = (base * base) % mod;
      }
      inverses.set(value, result);
    }
    return inverses.get(value);
  };
  let score = 0, ways = 1n;
  const answer = [];
  for (const [u, v] of routes) {
    const x = top(u - 1), y = top(v - 1);
    for (const r of x === y ? [x] : [x, y]) {
      if (ring[r]) continue;
      score += low[r];
      ways = (ways * inverse(many[r])) % mod;
    }
    if (x === y) {
      ring[x] = true;
    } else {
      root[y] = x;
      ring[x] = ring[x] || ring[y];
      if (low[y] < low[x]) {
        low[x] = low[y];
        many[x] = many[y];
      } else if (low[y] === low[x]) {
        many[x] += many[y];
      }
    }
    if (!ring[x]) {
      score -= low[x];
      ways = (ways * BigInt(many[x])) % mod;
    }
    answer.push([score, ways]);
  }
  return answer;
}

const n = data[0], m = data[1];
const a = data.slice(2, 2 + n);
const routes = [];
for (let j = 0; j < m; j++) routes.push([data[2 + n + 2 * j], data[3 + n + 2 * j]]);
console.log(patrolReport(a, routes).map((row) => row.join(" ")).join("\n"));
