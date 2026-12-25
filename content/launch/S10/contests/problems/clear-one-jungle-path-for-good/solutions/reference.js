const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// paths holds [u, v, w], path 1 first. Return [smallest sum, path number].
function bestClearing(n, paths) {
  const nodes = 2 * n;
  const group = new Int32Array(n + 1), top = new Int32Array(n + 1), up = new Int32Array(nodes), sz = new Int32Array(nodes);
  const thick = new Int32Array(nodes), heavy = new Int32Array(nodes), head = new Int32Array(nodes), place = new Int32Array(nodes);
  for (let x = 1; x <= n; x++) {
    group[x] = top[x] = x;
    sz[x] = 1;
  }
  const order = Array.from({ length: n - 1 }, (_, i) => i).sort((a, b) => paths[a][2] - paths[b][2] || a - b);
  const root = (x) => {
    while (group[x] !== x) x = group[x] = group[group[x]];
    return x;
  };
  const joins = [];
  let node = n, original = 0;
  for (const i of order) {
    const [u, v, w] = paths[i];
    const a = root(u), b = root(v), left = top[a], right = top[b];
    node++;
    up[left] = up[right] = node;
    sz[node] = sz[left] + sz[right];
    thick[node] = w;
    original += w * sz[left] * sz[right];
    group[a] = b;
    top[b] = node;
    joins.push(sz[left] <= sz[right] ? [i, left, u, right, v] : [i, right, v, left, u]);
  }
  for (let x = 1; x < node; x++) if (!heavy[up[x]] || sz[x] > sz[heavy[up[x]]]) heavy[up[x]] = x;
  const prefix = new Array(nodes).fill(0), chains = Array.from({ length: nodes }, () => []);
  for (let x = node; x >= 1; x--) {
    const p = up[x];
    head[x] = p && heavy[p] === x ? head[p] : x;
    place[x] = chains[head[x]].length;
    chains[head[x]].push(x);
    if (p) prefix[x] = prefix[p] + thick[p] * (sz[p] - sz[x]);
  }
  let saved = -1, chosen = 0;
  for (const [i, small, y, big, far] of joins) {
    let gain = paths[i][2] * sz[small] * sz[big], below = 0;
    let at = y, count = 1, z = 0;
    while (true) {
      let t = far;
      while (true) {
        const h = head[t];
        if (h <= big && thick[h] <= z) {
          const p = up[h];
          if (p && p <= big && thick[p] <= z) {
            t = p;
            continue;
          }
          t = h;
        } else {
          let lo = 0, hi = place[t];
          while (lo < hi) {
            const mid = (lo + hi) >> 1, c = chains[h][mid];
            if (c <= big && thick[c] <= z) hi = mid;
            else lo = mid + 1;
          }
          t = chains[h][lo];
        }
        break;
      }
      below += count * (sz[t] * z + prefix[t] - prefix[big]);
      if (at === small) break;
      const p = up[at];
      count = sz[p] - sz[at];
      z = thick[p];
      at = p;
    }
    gain -= below;
    if (gain > saved || (gain === saved && i < chosen)) {
      saved = gain;
      chosen = i;
    }
  }
  return [original - saved, chosen + 1];
}

const n = data[0];
const paths = Array.from({ length: n - 1 }, (_, i) => data.slice(1 + 3 * i, 4 + 3 * i));
console.log(bestClearing(n, paths).join(" "));
