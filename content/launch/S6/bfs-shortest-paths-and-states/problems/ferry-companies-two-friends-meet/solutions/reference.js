const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// companies[i] = [pickups, drops]. Return [rides, island], or [] if the friends cannot meet.
function meetPoint(n, companies, s, t) {
  const adj = Array.from({ length: n + 1 + companies.length }, () => []);
  companies.forEach(([ups, downs], i) => {
    for (const u of ups) adj[u].push(n + 1 + i);
    adj[n + 1 + i] = downs;
  });
  const search = (start) => {
    const d = new Int32Array(adj.length).fill(-1);
    d[start] = 0;
    const queue = [start];
    for (let h = 0; h < queue.length; h++) {
      const u = queue[h];
      for (const v of adj[u])
        if (d[v] < 0) {
          d[v] = d[u] + 1;
          queue.push(v);
        }
    }
    return d;
  };
  const a = search(s);
  const b = search(t);
  let best = [];
  for (let v = 1; v <= n; v++)
    if (a[v] >= 0 && b[v] >= 0) {
      const worst = Math.max(a[v], b[v]) / 2;
      if (best.length === 0 || worst < best[0]) best = [worst, v];
    }
  return best;
}

const [n, m, s, t] = data;
const companies = [];
let at = 4;
for (let i = 0; i < m; i++) {
  const p = data[at];
  const q = data[at + 1];
  at += 2;
  companies.push([data.slice(at, at + p), data.slice(at + p, at + p + q)]);
  at += p + q;
}
const answer = meetPoint(n, companies, s, t);
console.log(answer.length ? answer.join(" ") : "-1");
