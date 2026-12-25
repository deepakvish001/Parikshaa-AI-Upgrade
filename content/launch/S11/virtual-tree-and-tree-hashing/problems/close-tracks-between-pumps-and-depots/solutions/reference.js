function leastClosing(n, tracks, queries) {
  const L = 15;
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b, w] of tracks) {
    adj[a].push([b, w]);
    adj[b].push([a, w]);
  }
  const dep = new Int32Array(n + 1), tin = new Int32Array(n + 1), dist = new Array(n + 1).fill(0);
  const up = [], mn = [];
  for (let j = 0; j < L; j++) {
    up.push(new Int32Array(n + 1));
    mn.push(new Int32Array(n + 1));
  }
  up[0][1] = 1;
  mn[0][1] = 1000000000;
  const stack = [1], order = [];
  while (stack.length > 0) {
    const v = stack.pop();
    tin[v] = order.length;
    order.push(v);
    for (const [u, w] of adj[v]) {
      if (u === up[0][v]) continue;
      up[0][u] = v;
      mn[0][u] = w;
      dep[u] = dep[v] + 1;
      dist[u] = dist[v] + w;
      stack.push(u);
    }
  }
  for (let j = 1; j < L; j++)
    for (const v of order) {
      const half = up[j - 1][v];
      up[j][v] = up[j - 1][half];
      mn[j][v] = Math.min(mn[j - 1][v], mn[j - 1][half]);
    }
  function lca(a, b) {
    if (dep[a] < dep[b]) [a, b] = [b, a];
    for (let j = 0; j < L; j++) if (((dep[a] - dep[b]) >> j) & 1) a = up[j][a];
    if (a === b) return a;
    for (let j = L - 1; j >= 0; j--)
      if (up[j][a] !== up[j][b]) {
        a = up[j][a];
        b = up[j][b];
      }
    return up[0][a];
  }
  function narrowest(v, top) {
    const d = dep[v] - dep[top];
    let best = 1000000000;
    for (let j = 0; j < L; j++)
      if ((d >> j) & 1) {
        best = Math.min(best, mn[j][v]);
        v = up[j][v];
      }
    return best;
  }
  function small(listed) {
    const early = (a, b) => tin[a] - tin[b];
    const keys = listed.slice().sort(early);
    const both = new Set(keys);
    for (let i = 0; i + 1 < keys.length; i++) both.add(lca(keys[i], keys[i + 1]));
    return [...both].sort(early);
  }

  const far = 1e15;
  const asPump = new Array(n + 1).fill(0), asDepot = new Array(n + 1).fill(0);
  const answers = [];
  for (const [pumps, depots] of queries) {
    const vs = small(pumps.concat(depots));
    for (const v of pumps) asDepot[v] = far;
    for (const v of depots) asPump[v] = far;
    for (let i = vs.length - 1; i > 0; i--) {
      const v = vs[i], top = lca(vs[i - 1], v);
      const cut = narrowest(v, top);
      asPump[top] += Math.min(asPump[v], asDepot[v] + cut);
      asDepot[top] += Math.min(asDepot[v], asPump[v] + cut);
      asPump[v] = asDepot[v] = 0;
    }
    answers.push(Math.min(asPump[vs[0]], asDepot[vs[0]]));
    asPump[vs[0]] = asDepot[vs[0]] = 0;
  }
  return answers;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const n = data[at++], q = data[at++];
const tracks = [];
for (let i = 0; i + 1 < n; i++) tracks.push([data[at++], data[at++], data[at++]]);
const queries = [];
for (let i = 0; i < q; i++) {
  const x = data[at++], y = data[at++];
  queries.push([data.slice(at, at + x), data.slice(at + x, at + x + y)]);
  at += x + y;
}
console.log(leastClosing(n, tracks, queries).join("\n"));
