const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// chain[u]: for each centre whose piece holds u, [counts of the piece, counts of u's branch or null, distance]
// Ruins are 0..n-1; the middle of the tunnel above ruin v is node n + v. Distances count half tunnels.
function buildReach(n, parent) {
  const near = Array.from({ length: 2 * n }, () => []);
  for (let v = 1; v < n; v++) {
    near[v].push(n + v);
    near[n + v].push(v, parent[v]);
    near[parent[v]].push(n + v);
  }
  const chain = Array.from({ length: 2 * n }, () => []);
  const gone = new Uint8Array(2 * n), weight = new Int32Array(2 * n);
  const line = new Int32Array(2 * n), from = new Int32Array(2 * n), away = new Int32Array(2 * n);
  const spread = (start, back, dist) => {
    let size = 1;
    line[0] = start;
    from[0] = back;
    away[0] = dist;
    for (let h = 0; h < size; h++) {
      for (const v of near[line[h]]) {
        if (v === from[h] || gone[v]) continue;
        line[size] = v;
        from[size] = line[h];
        away[size++] = away[h] + 1;
      }
    }
    return size;
  };
  const add = (list) => {
    for (let d = 1; d < list.length; d++) list[d] += list[d - 1];
  };
  const todo = [0];
  while (todo.length) {
    const size = spread(todo.pop(), -1, 0);
    let centre = line[0];
    for (let h = 0; h < size; h++) weight[line[h]] = 1;
    for (let h = size - 1; h >= 0; h--) {
      if (2 * weight[line[h]] >= size) {
        centre = line[h];
        break;
      }
      weight[from[h]] += weight[line[h]];
    }
    const counts = [centre < n ? 1 : 0];
    chain[centre].push([counts, null, 0]);
    gone[centre] = 1;
    for (const start of near[centre]) {
      if (gone[start]) continue;
      todo.push(start);
      const many = spread(start, centre, 1);
      const branch = new Int32Array(away[many - 1] + 1);
      for (let h = 0; h < many; h++) {
        if (line[h] < n) branch[away[h]]++;
        chain[line[h]].push([counts, branch, away[h]]);
      }
      while (counts.length < branch.length) counts.push(0);
      for (let d = 0; d < branch.length; d++) counts[d] += branch[d];
      add(branch);
    }
    add(counts);
  }
  return chain;
}

// how many ruins are at most far half tunnels from node u
function within(chain, u, far) {
  let found = 0;
  for (const [counts, branch, dist] of chain[u]) {
    const rest = far - dist;
    if (rest < 0) continue;
    found += counts[Math.min(rest, counts.length - 1)];
    if (branch !== null) found -= branch[Math.min(rest, branch.length - 1)];
  }
  return found;
}

// tunnels: pairs of ruins 1..n; nights: lists of pairs [ruin, reach]. Return the answers.
function safeRuins(n, tunnels, nights) {
  const beside = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of tunnels) {
    beside[u].push(v);
    beside[v].push(u);
  }
  const order = [1], up = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
  for (const u of order) {
    for (const v of beside[u]) {
      if (v !== up[u]) {
        up[v] = u;
        order.push(v);
      }
    }
  }
  for (let h = n - 1; h >= 0; h--) size[up[order[h]]] += size[order[h]];
  // new numbers in a walk that takes the largest child first: a heavy path has numbers in a row
  const number = new Int32Array(n + 1), parent = new Int32Array(n), depth = new Int32Array(n), top = new Int32Array(n);
  for (const u of order) {
    const a = number[u];
    let now = a + 1;
    for (const v of beside[u].filter((x) => x !== up[u]).sort((x, y) => size[y] - size[x])) {
      number[v] = now;
      parent[now] = a;
      depth[now] = depth[a] + 1;
      top[now] = now === a + 1 ? top[a] : now;
      now += size[v];
    }
  }
  const chain = buildReach(n, parent);
  const meet = (u, v) => {
    while (top[u] !== top[v]) {
      if (top[u] > top[v]) u = parent[top[u]];
      else v = parent[top[v]];
    }
    return Math.min(u, v);
  };
  // the node `half` half tunnels above ruin v
  const climb = (v, half) => {
    let steps = half >> 1;
    while (v - top[v] < steps) {
      steps -= v - top[v] + 1;
      v = parent[top[v]];
    }
    return v - steps + (half % 2 ? n : 0);
  };
  // the common part of two neighbourhoods [centre, reach in half tunnels]; reach -1: nothing
  const common = (one, two) => {
    const [a, ra] = one, [b, rb] = two;
    if (ra < 0 || rb < 0) return [0, -1];
    const halfA = a >= n ? 1 : 0, halfB = b >= n ? 1 : 0, u = a - halfA * n, v = b - halfB * n;
    const deepA = 2 * depth[u] - halfA, deepB = 2 * depth[v] - halfB;
    const high = Math.min(2 * depth[meet(u, v)], deepA, deepB);
    const gap = deepA + deepB - 2 * high;
    if (gap > ra + rb) return [0, -1];
    if (ra >= gap + rb) return two;
    if (rb >= gap + ra) return one;
    const steps = (gap + ra - rb) / 2; // from a towards b
    const centre = steps <= deepA - high ? climb(u, steps + halfA) : climb(v, gap - steps + halfB);
    return [centre, (ra + rb - gap) / 2];
  };
  return nights.map((camps) => {
    const parts = camps.map(([c, r]) => [number[c], 2 * r]), k = parts.length;
    const after = new Array(k + 1).fill([0, 4 * n]); // common part of the camps i, i + 1, ...
    for (let i = k - 1; i > 0; i--) after[i] = common(parts[i], after[i + 1]);
    let before = [0, 4 * n], found = 0;
    for (let i = 0; i < k; i++) {
      const [centre, reach] = common(before, after[i + 1]);
      found += within(chain, centre, reach);
      before = common(before, parts[i]);
    }
    return found - (k - 1) * within(chain, before[0], before[1]);
  });
}

const n = data[0], q = data[1], tunnels = [], nights = [];
let at = 2;
for (let i = 1; i < n; i++, at += 2) tunnels.push([data[at], data[at + 1]]);
for (let i = 0; i < q; i++) {
  const k = data[at++], camps = [];
  for (let j = 0; j < k; j++, at += 2) camps.push([data[at], data[at + 1]]);
  nights.push(camps);
}
console.log(safeRuins(n, tunnels, nights).join("\n"));
