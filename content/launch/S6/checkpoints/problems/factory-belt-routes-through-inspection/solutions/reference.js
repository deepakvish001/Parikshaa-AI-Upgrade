const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// belts holds [a, b]; check[0] is about station 1.
function inspectedRoutes(n, belts, check) {
  const MOD = 1000000007;
  const graph = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [a, b] of belts) {
    graph[a].push(b);
    waiting[b]++;
  }
  const raw = new Array(n + 1).fill(0);
  const safe = new Array(n + 1).fill(0);
  raw[1] = 1;
  const order = [];
  for (let v = 1; v <= n; v++) if (waiting[v] === 0) order.push(v);
  for (let h = 0; h < order.length; h++) {
    const u = order[h];
    if (check[u - 1] === "1") {
      safe[u] = (safe[u] + raw[u]) % MOD;
      raw[u] = 0;
    }
    for (const v of graph[u]) {
      raw[v] = (raw[v] + raw[u]) % MOD;
      safe[v] = (safe[v] + safe[u]) % MOD;
      if (--waiting[v] === 0) order.push(v);
    }
  }
  return safe[n];
}

const n = Number(data[0]);
const m = Number(data[1]);
const belts = [];
for (let i = 0; i < m; i++) belts.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(inspectedRoutes(n, belts, data[2]));
