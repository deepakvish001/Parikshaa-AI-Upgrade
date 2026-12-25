const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lower(a, x) {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function countGroup(nodes, dists, from, to, sign, reach, partners) {
  const kept = [];
  for (let i = from; i < to; i++) if (reach[nodes[i]] >= dists[i]) kept.push(i);
  const m = kept.length;
  const byDist = kept.slice().sort((a, b) => dists[a] - dists[b]);
  const byRoom = kept.slice().sort((a, b) => reach[nodes[a]] - dists[a] - (reach[nodes[b]] - dists[b]));
  const values = new Float64Array(m);
  for (let i = 0; i < m; i++) values[i] = reach[nodes[kept[i]]] - dists[kept[i]];
  values.sort();
  const fen = new Int32Array(m + 1);
  let added = 0;
  for (const q of byRoom) {
    const limit = reach[nodes[q]] - dists[q];
    while (added < m && dists[byDist[added]] <= limit) {
      const p = byDist[added++];
      for (let at = lower(values, reach[nodes[p]] - dists[p]) + 1; at <= m; at += at & -at) fen[at]++;
    }
    let smaller = 0;
    for (let at = lower(values, dists[q]); at > 0; at -= at & -at) smaller += fen[at];
    partners[nodes[q]] += sign * (added - smaller);
  }
}

// r[i] is the range of office i + 1; edges holds [u, v, w]. Return n counts.
function mailPartners(n, r, edges) {
  const reach = [0, ...r];
  const road = [];
  for (let i = 0; i <= n; i++) road.push([]);
  for (const [u, v, w] of edges) {
    road[u].push([v, w]);
    road[v].push([u, w]);
  }
  const removed = new Uint8Array(n + 1);
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1);
  const partners = new Int32Array(n + 1);
  const roots = [1];
  while (roots.length) {
    const root = roots.pop();
    parent[root] = 0;
    const order = [root];
    for (let i = 0; i < order.length; i++) {
      const u = order[i];
      for (const [v] of road[u]) if (v !== parent[u] && !removed[v]) { parent[v] = u; order.push(v); }
    }
    for (const u of order) size[u] = 1;
    let centre = root;
    for (let i = order.length - 1; i >= 0; i--) {
      const u = order[i];
      if (2 * size[u] >= order.length) { centre = u; break; }
      size[parent[u]] += size[u];
    }
    const nodes = [centre];
    const dists = [0];
    countGroup(nodes, dists, 0, 1, -1, reach, partners);
    for (const [first, length] of road[centre]) {
      if (removed[first]) continue;
      const start = nodes.length;
      nodes.push(first);
      dists.push(length);
      parent[first] = centre;
      for (let i = start; i < nodes.length; i++) {
        const u = nodes[i];
        for (const [v, w] of road[u]) {
          if (v !== parent[u] && !removed[v]) {
            parent[v] = u;
            nodes.push(v);
            dists.push(dists[i] + w);
          }
        }
      }
      countGroup(nodes, dists, start, nodes.length, -1, reach, partners);
    }
    countGroup(nodes, dists, 0, nodes.length, 1, reach, partners);
    removed[centre] = 1;
    for (const [v] of road[centre]) if (!removed[v]) roots.push(v);
  }
  return Array.from(partners.subarray(1));
}

const n = data[0];
const r = data.slice(1, n + 1);
const edges = [];
for (let i = n + 1; i < data.length; i += 3) edges.push([data[i], data[i + 1], data[i + 2]]);
console.log(mailPartners(n, r, edges).join(" "));
