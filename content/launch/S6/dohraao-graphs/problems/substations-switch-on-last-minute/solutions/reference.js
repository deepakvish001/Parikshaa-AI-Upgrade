const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function gridReady(n, t, rules) {
  const adj = Array.from({ length: n }, () => []);
  const waits = new Int32Array(n), start = new Int32Array(n);
  for (const [u, v] of rules) {
    adj[u - 1].push(v - 1);
    waits[v - 1]++;
  }
  const queue = [];
  for (let i = 0; i < n; i++) if (waits[i] === 0) queue.push(i);
  let last = 0;
  for (let h = 0; h < queue.length; h++) {
    const u = queue[h];
    const done = start[u] + t[u];
    last = Math.max(last, done);
    for (const v of adj[u]) {
      start[v] = Math.max(start[v], done);
      if (--waits[v] === 0) queue.push(v);
    }
  }
  return queue.length === n ? last : -1;
}

const [n, m] = data;
const t = data.slice(2, 2 + n);
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(gridReady(n, t, rules));
