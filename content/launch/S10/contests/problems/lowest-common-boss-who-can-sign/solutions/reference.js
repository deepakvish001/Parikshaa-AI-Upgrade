const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// boss[i] is the boss of agent i (boss[1] = 0); limit[i] is agent i's limit. Return one answer per request [a, b, x].
function lowestSigners(n, boss, limit, requests) {
  const LOG = 16;
  const up = [Int32Array.from(boss)];
  const best = [Int32Array.from(limit)];
  best[0][0] = 2000000000;
  for (let j = 1; j < LOG; j++) {
    const u = up[j - 1], m = best[j - 1];
    up.push(u.map((v) => u[v]));
    best.push(m.map((value, v) => Math.max(value, m[u[v]])));
  }
  const depth = new Int32Array(n + 1);
  for (let v = 2; v <= n; v++) depth[v] = depth[boss[v]] + 1;
  return requests.map(([p, s, x]) => {
    let a = p, b = s;
    if (depth[a] < depth[b]) [a, b] = [b, a];
    const gap = depth[a] - depth[b];
    for (let j = 0; j < LOG; j++) if ((gap >> j) & 1) a = up[j][a];
    if (a !== b) {
      for (let j = LOG - 1; j >= 0; j--)
        if (up[j][a] !== up[j][b]) {
          a = up[j][a];
          b = up[j][b];
        }
      a = up[0][a];
    }
    for (let j = LOG - 1; j >= 0; j--) if (best[j][a] < x) a = up[j][a];
    return a === 0 ? -1 : a;
  });
}

const n = data[0], q = data[1];
const limit = [0, ...data.slice(2, n + 2)];
const boss = [0, 0, ...data.slice(n + 2, 2 * n + 1)];
const requests = [];
for (let i = 0; i < q; i++) requests.push(data.slice(2 * n + 1 + 3 * i, 2 * n + 4 + 3 * i));
console.log(lowestSigners(n, boss, limit, requests).join("\n"));
