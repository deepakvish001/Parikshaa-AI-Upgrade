const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tracks and asks hold pairs. Return the answers in the order of asks.
function firstBackupDays(n, tracks, asks) {
  const boss = Int32Array.from({ length: n + 1 }, (_, i) => i);
  const find = (a) => {
    while (boss[a] !== a) a = boss[a] = boss[boss[a]];
    return a;
  };
  const near = Array.from({ length: n + 1 }, () => []), extra = [];
  tracks.forEach(([u, v], i) => {
    const a = find(u), b = find(v);
    if (a === b) {
      extra.push([i + 1, u, v]);
    } else {
      boss[a] = b;
      near[u].push(v);
      near[v].push(u);
    }
  });
  // hang the forest: parent, depth, one long jump a station
  const up = new Int32Array(n + 1), jump = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1), root = new Int32Array(n + 1);
  for (let start = 1; start <= n; start++) {
    if (root[start]) continue;
    root[start] = up[start] = jump[start] = start;
    const order = [start];
    for (let i = 0; i < order.length; i++) {
      const v = order[i], j = jump[v];
      const far = depth[v] - depth[j] === depth[j] - depth[jump[j]] ? jump[j] : v;
      for (const x of near[v]) {
        if (x === up[v]) continue;
        up[x] = v;
        jump[x] = far;
        depth[x] = depth[v] + 1;
        root[x] = start;
        order.push(x);
      }
    }
  }
  const climb = (a, goal) => {
    while (depth[a] > goal) a = depth[jump[a]] >= goal ? jump[a] : up[a];
    return a;
  };
  const meet = (a, b) => {
    const low = Math.min(depth[a], depth[b]);
    a = climb(a, low);
    b = climb(b, low);
    while (a !== b) {
      const far = jump[a] !== jump[b];
      a = far ? jump[a] : up[a];
      b = far ? jump[b] : up[b];
    }
    return a;
  };
  // groups of forest tracks; the track from v to its parent is called v
  const never = tracks.length + 1;
  const lead = Int32Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Int32Array(n + 1).fill(1), top = up.slice();
  const first = new Int32Array(n + 1).fill(never), joined = new Int32Array(n + 1).fill(never);
  const merge = (a, b, day) => {
    if (size[a] < size[b]) [a, b] = [b, a];
    if (size[a] === 1) first[a] = day;
    if (size[b] === 1) first[b] = day;
    lead[b] = a;
    joined[b] = day;
    size[a] += size[b];
    if (depth[top[b]] < depth[top[a]]) top[a] = top[b];
    return a;
  };
  for (const [day, u, v] of extra) {
    const goal = depth[meet(u, v)];
    let whole = 0;
    for (let s of [u, v]) {
      while (depth[s] > goal) {
        let c = s;
        while (lead[c] !== c) c = lead[c];
        s = top[c];
        if (whole !== c) whole = whole ? merge(whole, c, day) : c;
      }
    }
  }
  return asks.map(([a, b]) => {
    if (root[a] !== root[b]) return -1;
    const p = meet(a, b);
    let x = a !== p ? a : climb(b, depth[p] + 1);
    let y = b !== p ? b : climb(a, depth[p] + 1);
    let day = x === y ? first[x] : 0;
    while (x !== y && day < never) {
      if (joined[x] > joined[y]) [x, y] = [y, x];
      day = joined[x];
      x = lead[x];
    }
    return day < never ? day : -1;
  });
}

const [n, m, q] = data;
const pairs = [];
for (let i = 0; i < m + q; i++) pairs.push([data[2 * i + 3], data[2 * i + 4]]);
console.log(firstBackupDays(n, pairs.slice(0, m), pairs.slice(m)).join("\n"));
