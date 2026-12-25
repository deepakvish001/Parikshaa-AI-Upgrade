const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// trails and hikes hold pairs. Return one count per hike.
function bridgeChoices(n, trails, hikes) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of trails) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const total = 2 * n + 1;
  const up = new Int32Array(total), disc = new Int32Array(n + 1), low = new Int32Array(n + 1);
  const from = new Int32Array(n + 1), at = new Int32Array(n + 1);
  let clock = 1, blocks = n;
  disc[1] = low[1] = 1;
  const held = [], todo = [1];
  while (todo.length) {
    const x = todo[todo.length - 1];
    if (at[x] < adj[x].length) {
      const y = adj[x][at[x]++];
      if (!disc[y]) {
        disc[y] = low[y] = ++clock;
        from[y] = x;
        held.push(y);
        todo.push(y);
      } else if (y !== from[x]) low[x] = Math.min(low[x], disc[y]);
      continue;
    }
    todo.pop();
    const p = from[x];
    if (!p) continue;
    low[p] = Math.min(low[p], low[x]);
    if (low[x] >= disc[p]) {
      up[++blocks] = p;
      while (true) {
        const y = held.pop();
        up[y] = blocks;
        if (y === x) break;
      }
    }
  }
  const kids = Array.from({ length: blocks + 1 }, () => []);
  for (let x = 2; x <= blocks; x++) kids[up[x]].push(x);
  const order = [1], depth = new Int32Array(total);
  for (let i = 0; i < order.length; i++)
    for (const y of kids[order[i]]) {
      depth[y] = depth[order[i]] + 1;
      order.push(y);
    }
  const size = new Int32Array(total), weight = new Int32Array(total), heavy = new Int32Array(total);
  for (let i = order.length - 1; i >= 0; i--) {
    const x = order[i];
    size[x] += x <= n ? 1 : 0;
    weight[x] += 1;
    size[up[x]] += size[x];
    weight[up[x]] += weight[x];
  }
  for (const x of order)
    if (x !== 1 && (!heavy[up[x]] || weight[x] > weight[heavy[up[x]]])) heavy[up[x]] = x;
  const head = new Int32Array(total), where = new Int32Array(total), line = [], stack = [1];
  while (stack.length) {
    const h = stack.pop();
    for (let x = h; x; x = heavy[x]) {
      head[x] = h;
      where[x] = line.length;
      line.push(x);
      for (const y of kids[x]) if (y !== heavy[x]) stack.push(y);
    }
  }
  const climb = (x, k) => {
    while (depth[x] - depth[head[x]] < k) {
      k -= depth[x] - depth[head[x]] + 1;
      x = up[head[x]];
    }
    return line[where[x] - k];
  };
  return hikes.map(([s, t]) => {
    let a = s, b = t;
    while (head[a] !== head[b]) {
      if (depth[head[a]] > depth[head[b]]) a = up[head[a]];
      else b = up[head[b]];
    }
    const meet = depth[a] < depth[b] ? a : b;
    const rise = depth[s] - depth[meet], dist = rise + depth[t] - depth[meet];
    if (dist < 4) return 0;
    let sides = 1;
    for (const [start, far, own] of [[s, t, rise], [t, s, dist - rise]]) {
      const near = own >= 1 ? climb(start, 1) : climb(far, dist - 1);
      const cut = own >= 2 ? climb(start, 2) : climb(far, dist - 2);
      sides *= up[near] === cut ? size[near] : n - size[cut];
    }
    return sides;
  });
}

const [n, m, q] = data;
const pairs = (at, count) => Array.from({ length: count }, (_, i) => [data[at + 2 * i], data[at + 2 * i + 1]]);
console.log(bridgeChoices(n, pairs(3, m), pairs(3 + 2 * m, q)).join("\n"));
