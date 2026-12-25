const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tunnels: pairs [a, b]. events: [1, a, b], [2, i] or [3, a, b]. Return the answers in order.
function weakTunnels(n, tunnels, events) {
  const q = events.length;
  const life = tunnels.map(([a, b]) => [a, b, 0, q - 1]);
  const questions = [];
  events.forEach((e, t) => {
    if (e[0] === 1) life.push([e[1], e[2], t, q]);
    else if (e[0] === 2) life[e[1] - 1][3] = t;
    else questions.push([t, e[1], e[2]]);
  });
  const answers = [];

  // A stretch [l, r) of events, a forest of lasting tunnels [u, v, length] on `size` places, the tunnels
  // [u, v, from, to] that change inside and the questions [t, a, b] inside.
  function solve(l, r, size, forest, moving, asked) {
    if (asked.length === 0) return;
    const lasting = forest.slice();
    const rest = [];
    for (const m of moving) {
      if (m[2] <= l && m[3] >= r) lasting.push([m[0], m[1], 1]);
      else rest.push(m);
    }
    const edges = lasting.length;
    // 1. a spanning forest of the lasting tunnels
    const start = new Int32Array(size + 2);
    const near = new Int32Array(2 * edges);
    for (const [u, v] of lasting) {
      start[u + 1]++;
      start[v + 1]++;
    }
    for (let x = 1; x <= size; x++) start[x] += start[x - 1];
    const fill = start.slice();
    lasting.forEach(([u, v], i) => {
      near[fill[u]++] = i;
      near[fill[v]++] = i;
    });
    const up = new Int32Array(size).fill(-1);
    const upLength = new Int32Array(size);
    const depth = new Int32Array(size).fill(-1);
    const order = new Int32Array(size);
    const inForest = new Uint8Array(edges);
    let tail = 0;
    for (let root = 0; root < size; root++) {
      if (depth[root] >= 0) continue;
      depth[root] = 0;
      let head = tail;
      order[tail++] = root;
      while (head < tail) {
        const u = order[head++];
        for (let k = start[u]; k < start[u + 1]; k++) {
          const i = near[k];
          const v = lasting[i][0] ^ lasting[i][1] ^ u;
          if (depth[v] >= 0) continue;
          depth[v] = depth[u] + 1;
          up[v] = u;
          upLength[v] = lasting[i][2];
          inForest[i] = 1;
          order[tail++] = v;
        }
      }
    }
    // 2. every other tunnel closes a ring: glue the ring into its highest place
    const group = new Int32Array(size);
    for (let x = 0; x < size; x++) group[x] = x;
    const find = (x) => {
      while (group[x] !== x) {
        group[x] = group[group[x]];
        x = group[x];
      }
      return x;
    };
    for (let i = 0; i < edges; i++) {
      if (inForest[i]) continue;
      let u = find(lasting[i][0]);
      let v = find(lasting[i][1]);
      while (u !== v) {
        if (depth[u] < depth[v]) [u, v] = [v, u];
        group[u] = find(up[u]);
        u = group[u];
      }
    }
    // 3. keep the named places and the forks between them, and turn chains into one long tunnel
    const keep = new Uint8Array(size);
    for (const m of rest) keep[find(m[0])] = keep[find(m[1])] = 1;
    for (const a of asked) keep[find(a[1])] = keep[find(a[2])] = 1;
    const hang = new Int32Array(size).fill(-1);
    const hangLength = new Int32Array(size);
    const thin = [];
    for (let k = size - 1; k >= 0; k--) {
      const x = order[k];
      if (group[x] !== x || up[x] < 0 || (!keep[x] && hang[x] < 0)) continue;
      const y = keep[x] ? x : hang[x];
      const length = upLength[x] + (keep[x] ? 0 : hangLength[x]);
      const p = find(up[x]);
      if (!keep[p]) {
        if (hang[p] < 0) {
          hang[p] = y;
          hangLength[p] = length;
          continue;
        }
        keep[p] = 1;
        thin.push([p, hang[p], hangLength[p]]);
      }
      thin.push([p, y, length]);
    }
    if (r - l === 1) {
      let answer = 0;
      for (const e of thin) answer += e[2];
      if (thin.length === 0 && find(asked[0][1]) !== find(asked[0][2])) answer = -1;
      answers.push(answer);
      return;
    }
    const name = new Int32Array(size);
    let many = 0;
    for (let x = 0; x < size; x++) if (keep[x]) name[x] = many++;
    for (const e of thin) {
      e[0] = name[e[0]];
      e[1] = name[e[1]];
    }
    const mid = (l + r) >> 1;
    const next = rest.map((m) => [name[find(m[0])], name[find(m[1])], m[2], m[3]]);
    const asks = asked.map((a) => [a[0], name[find(a[1])], name[find(a[2])]]);
    solve(l, mid, many, thin, next.filter((m) => m[2] < mid), asks.filter((a) => a[0] < mid));
    solve(mid, r, many, thin, next.filter((m) => m[3] > mid), asks.filter((a) => a[0] >= mid));
  }

  solve(0, q, n + 1, [], life, questions);
  return answers;
}

const [n, m, q] = data;
const tunnels = [];
const events = [];
let at = 3;
for (let i = 0; i < m; i++) {
  tunnels.push([data[at], data[at + 1]]);
  at += 2;
}
for (let t = 0; t < q; t++) {
  const long = data[at] === 2 ? 2 : 3;
  events.push(data.slice(at, at + long));
  at += long;
}
console.log(weakTunnels(n, tunnels, events).join("\n"));
