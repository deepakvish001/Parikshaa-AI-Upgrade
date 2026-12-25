const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let caves = 0;
let up, heavy, top, pos, stop;  // of a cave: where it was dug from, the next cave of its chain, the head of its chain, its place; of a head: the last place of its chain
let share;  // Fenwick tree: a cave and what its open side lines bring to it
let cuts;  // Fenwick tree: the places where blocked and open tunnels change; the tunnel above a cave has the place of the cave
let given;  // of a head: what its line brings to the cave above it

function add(tree, i, s) {
  for (; i <= caves + 1; i += i & -i) tree[i] += s;
}

function sum(tree, i) {
  let s = 0;
  for (; i > 0; i &= i - 1) s += tree[i];
  return s;
}

// The place of cut number k. An odd cut begins blocked tunnels, an even one open tunnels.
function cutPlace(k) {
  let i = 0;
  for (let step = 1 << 16; step > 0; step >>= 1) {
    if (i + step <= caves + 1 && cuts[i + step] < k) {
      i += step;
      k -= cuts[i];
    }
  }
  return i + 1;
}

// The miners of the open piece of the chain of h that begins at place i.
function piece(i, h) {
  const k = sum(cuts, i + 1);
  const j = k % 2 === 1 ? i : Math.min(cutPlace(k + 1) - 1, stop[h]);
  return sum(share, j) - sum(share, i - 1);
}

function refresh(h) {
  const now = sum(cuts, pos[h]) % 2 === 1 ? 0 : piece(pos[h], h);
  const change = now - given[h];
  if (change === 0) return false;
  given[h] = now;
  add(share, pos[up[h]], change);
  return true;
}

// The tunnels at the places i..j become blocked (rock = 1) or open (rock = 0).
function paint(i, j, rock) {
  const before = sum(cuts, i - 1), after = sum(cuts, j + 1);
  for (let k = before; k < after; k++) add(cuts, cutPlace(before + 1), -1);
  if (before % 2 !== rock) add(cuts, i, 1);
  if (after % 2 !== rock) add(cuts, j + 1, 1);
}

function route(u, v, rock) {
  while (top[u] !== top[v]) {
    if (top[u] < top[v]) [u, v] = [v, u];
    const h = top[u];
    paint(pos[h], pos[u], rock);
    refresh(h);
    u = up[h];
  }
  const i = Math.min(pos[u], pos[v]), j = Math.max(pos[u], pos[v]);
  if (i < j) paint(i + 1, j, rock);
  let h = top[u];
  while (h !== 1 && refresh(h)) h = top[up[h]];
}

function reach(x) {
  while (true) {
    const h = top[x], k = sum(cuts, pos[x]);
    if (k % 2 === 1) return piece(pos[x], h);
    const i = cutPlace(k) - 1;  // the last blocked tunnel above x in this order
    if (i >= pos[h]) return piece(i, h);
    x = up[h];
  }
}

// p[i] is the cave from which cave i was dug. ops[i] is [1, u, v], [2, u, v] or [3, v].
// Return the answers in order.
function minersTogether(n, p, ops) {
  caves = n;
  up = p;
  heavy = new Int32Array(n + 1);
  top = new Int32Array(n + 1);
  pos = new Int32Array(n + 1);
  stop = new Int32Array(n + 1);
  share = new Int32Array(n + 2);
  cuts = new Int32Array(n + 2);
  given = new Int32Array(n + 1).fill(1);
  given[0] = 0;
  for (let v = n; v > 1; v--) given[p[v]] += given[v];
  for (let v = 2; v <= n; v++) {
    if (heavy[p[v]] === 0 || given[v] > given[heavy[p[v]]]) heavy[p[v]] = v;
  }
  let places = 0;
  for (let h = 1; h <= n; h++) {
    if (top[h] !== 0) continue;
    for (let v = h; v !== 0; v = heavy[v]) {
      top[v] = h;
      pos[v] = ++places;
      add(share, places, given[v] - given[heavy[v]]);
    }
    stop[h] = places;
  }
  add(cuts, 1, 1);
  add(cuts, 2, 1);
  add(cuts, n + 1, 1);
  const answers = [];
  for (const op of ops) {
    if (op[0] === 3) {
      answers.push(reach(op[1]));
    } else {
      route(op[1], op[2], op[0] === 1 ? 1 : 0);
    }
  }
  return answers;
}

const n = data[0], q = data[1];
const p = Int32Array.from([0, 0, ...data.slice(2, n + 1)]);
let at = n + 1;
const ops = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 3 ? 2 : 3;
  ops.push(data.slice(at, at + size));
  at += size;
}
console.log(minersTogether(n, p, ops).join("\n"));
