function countIdle(n, tracks, queries) {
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

  const far = 1e18;
  const first = new Array(n + 1).fill(far), second = new Array(n + 1).fill(far);
  const source = new Int32Array(n + 1);
  const offer = (v, value, origin) => {
    if (value < first[v]) {
      second[v] = first[v];
      first[v] = value;
      source[v] = origin;
    } else if (value < second[v]) second[v] = value;
  };
  const answers = [];
  for (const pumps of queries) {
    const vs = small(pumps.map((p) => p[0]));
    const above = vs.map((v, i) => (i ? lca(vs[i - 1], v) : 0));
    for (const [v, t] of pumps) offer(v, t, v);
    for (let i = vs.length - 1; i > 0; i--) {
      const v = vs[i], top = above[i];
      offer(top, first[v] + dist[v] - dist[top], v);
    }
    for (let i = 1; i < vs.length; i++) {
      const v = vs[i], top = above[i];
      offer(v, (source[top] !== v ? first[top] : second[top]) + dist[v] - dist[top], top);
    }
    let idle = 0;
    for (const [v, t] of pumps) if ((source[v] !== v ? first[v] : second[v]) <= t) idle++;
    answers.push(idle);
    for (const v of vs) {
      first[v] = second[v] = far;
      source[v] = 0;
    }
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
  const list = [];
  for (let k = data[at++]; k > 0; k--) list.push([data[at++], data[at++]]);
  queries.push(list);
}
console.log(countIdle(n, tracks, queries).join("\n"));
