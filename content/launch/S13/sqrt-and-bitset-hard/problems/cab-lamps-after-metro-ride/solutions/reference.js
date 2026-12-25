const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function flip(bits, t) {
  bits[t >> 5] ^= 1 << (t & 31);
}

function ones(x) {
  x -= (x >>> 1) & 0x55555555;
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return Math.imul((x + (x >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
}

// types[i] and parents[i] belong to station i (index 0 is not used); an event is [1, x, t] or [2, u, v].
function lampsLit(n, types, parents, events) {
  const gap = 200;
  const words = (n >> 5) + 1;
  const kids = Array.from({ length: n + 1 }, () => []);
  for (let x = 2; x <= n; x++) kids[parents[x]].push(x);
  const order = [];
  const todo = [1];
  const depth = new Int32Array(n + 1);
  const into = new Int32Array(n + 1);
  while (todo.length) {
    const x = todo.pop();
    into[x] = order.length;
    order.push(x);
    for (const y of kids[x]) {
      depth[y] = depth[x] + 1;
      todo.push(y);
    }
  }
  const size = new Int32Array(n + 1).fill(1);
  const tall = new Int32Array(n + 1);
  const mark = new Int32Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    const x = order[i];
    const up = parents[x];
    if (x === 1 || tall[x] === gap) {
      mark[x] = x;
      tall[x] = -1;
    }
    size[up] += size[x];
    tall[up] = Math.max(tall[up], tall[x] + 1);
  }
  const row = new Array(n + 1).fill(null);
  const marked = [];
  for (const x of order) {
    if (!mark[x]) {
      mark[x] = mark[parents[x]];
      continue;
    }
    marked.push(x);
    const bits = new Int32Array(words);
    let y = x;
    while (y !== 0 && (y === x || mark[y] !== y)) {
      flip(bits, types[y]);
      y = parents[y];
    }
    if (y !== 0) for (let i = 0; i < words; i++) bits[i] ^= row[y][i];
    row[x] = bits;
  }
  const answers = [];
  const lamps = new Int32Array(words);
  for (const [what, x, y] of events) {
    if (what === 1) {
      for (const s of marked) {
        if (into[s] >= into[x] && into[s] < into[x] + size[x]) {
          flip(row[s], types[x]);
          flip(row[s], y);
        }
      }
      types[x] = y;
      continue;
    }
    const first = row[mark[x]];
    const second = row[mark[y]];
    for (let i = 0; i < words; i++) lamps[i] = first[i] ^ second[i];
    for (let s of [x, y]) {
      while (s !== mark[s]) {
        flip(lamps, types[s]);
        s = parents[s];
      }
    }
    let u = x;
    let v = y;
    while (mark[u] !== mark[v]) {
      if (depth[mark[u]] >= depth[mark[v]]) u = parents[mark[u]];
      else v = parents[mark[v]];
    }
    while (u !== v) {
      if (depth[u] >= depth[v]) u = parents[u];
      else v = parents[v];
    }
    flip(lamps, types[u]);
    let lit = 0;
    for (let i = 0; i < words; i++) lit += ones(lamps[i]);
    answers.push(lit);
  }
  return answers;
}

const [n, q] = data;
const types = [0, ...data.slice(2, n + 2)];
const parents = [0, 0, ...data.slice(n + 2, 2 * n + 1)];
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 * n + 1 + 3 * i, 2 * n + 4 + 3 * i));
console.log(lampsLit(n, types, parents, events).join("\n"));
