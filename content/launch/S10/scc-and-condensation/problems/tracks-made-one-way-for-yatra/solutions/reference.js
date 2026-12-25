const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// strong components of links[u] = [v, track, ...]; with skipSame a track is not used back
function parts(n, links, skipSame) {
  const index = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const comp = new Int32Array(n + 1);
  const pos = new Int32Array(n + 1);
  const via = new Int32Array(n + 1).fill(-1);
  const stack = [];
  let timer = 0;
  let total = 0;
  for (let start = 1; start <= n; start++) {
    if (index[start]) continue;
    const todo = [start];
    while (todo.length) {
      const u = todo[todo.length - 1];
      if (!index[u]) {
        index[u] = low[u] = ++timer;
        stack.push(u);
      }
      if (pos[u] < links[u].length) {
        const v = links[u][pos[u]];
        const e = links[u][pos[u] + 1];
        pos[u] += 2;
        if (skipSame && e === via[u]) continue;
        if (!index[v]) {
          via[v] = e;
          todo.push(v);
        } else if (!comp[v]) {
          low[u] = Math.min(low[u], index[v]);
        }
        continue;
      }
      todo.pop();
      if (low[u] === index[u]) {
        total++;
        let x;
        do {
          x = stack.pop();
          comp[x] = total;
        } while (x !== u);
      }
      if (todo.length) {
        const p = todo[todo.length - 1];
        low[p] = Math.min(low[p], low[u]);
      }
    }
  }
  return [comp, total];
}

// tracks holds [u, v, t]: t = 1 is one-way u to v, t = 2 is two-way. Return [circles, largest].
function yatraPlan(n, tracks) {
  const arcs = Array.from({ length: n + 1 }, () => []);
  const links = Array.from({ length: n + 1 }, () => []);
  tracks.forEach(([u, v, t], e) => {
    arcs[u].push(v, e);
    if (t === 2) arcs[v].push(u, e);
  });
  const [strong] = parts(n, arcs, false);
  tracks.forEach(([u, v], e) => {
    if (strong[u] === strong[v]) {
      links[u].push(v, e);
      links[v].push(u, e);
    }
  });
  const [circle, total] = parts(n, links, true);
  const size = new Int32Array(total + 1);
  let largest = 0;
  for (let x = 1; x <= n; x++) largest = Math.max(largest, ++size[circle[x]]);
  return [total, largest];
}

const n = data[0];
const tracks = [];
for (let i = 0; i < data[1]; i++) tracks.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(yatraPlan(n, tracks).join(" "));
