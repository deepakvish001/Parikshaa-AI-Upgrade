const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let up, heavy, top, pos;  // of a cave: where it was dug from, the next cave of its chain, the head of its chain, its place in the order of chains
let starts, stops;  // Fenwick trees: where the pieces of ropes begin and end
let bend;  // of a head: the ropes that go on upwards after its tunnel
let pairKey;  // a hash table: two caves dug from one cave, and the ropes that go up from one and down to the other
let pairRopes;
let caves = 0, met = 0;

function add(tree, i, s) {
  for (; i <= caves; i += i & -i) tree[i] += s;
}

function sum(tree, i) {
  let s = 0;
  for (; i > 0; i &= i - 1) s += tree[i];
  return s;
}

function slot(key) {
  let i = (key % 131071);
  while (pairKey[i] != 0 && pairKey[i] != key) i = i == 131070 ? 0 : i + 1;
  return i;
}

// One piece of a chain. s is 1 for a new rope, -1 for a rope that goes away, 0 for a lift.
function piece(i, j, s) {
  if (s == 0) {
    met += sum(starts, j) - sum(stops, i - 1);
  } else {
    add(starts, i, s);
    add(stops, j, s);
  }
}

// The way from x up to l. Returns the last cave before l, or 0 when x is l.
function climb(x, l, s) {
  let last = 0;
  while (top[x] != top[l]) {
    last = top[x];
    piece(pos[last], pos[x], s);
    x = up[last];
    if (x != l) {
      if (s == 0) met -= bend[last];
      bend[last] += s;
    }
  }
  if (x != l) {
    piece(pos[l] + 1, pos[x], s);
    last = heavy[l];
  }
  return last;
}

function pass(u, v, s) {
  let x = u, y = v;
  while (top[x] != top[y]) {
    if (top[x] > top[y]) {
      x = up[top[x]];
    } else {
      y = up[top[y]];
    }
  }
  let l = pos[x] < pos[y] ? x : y;
  let one = climb(u, l, s), two = climb(v, l, s);
  if (one == 0 || two == 0) return;
  let key = one < two ? one * (caves + 1) + two : two * (caves + 1) + one;
  let i = slot(key);
  if (s == 0) {
    met -= pairRopes[i];
  } else {
    pairKey[i] = key;
    pairRopes[i] += s;
  }
}

// p[i] is the cave from which cave i was dug. ops[i] is {1, u, v}, {2, i} or {3, u, v}.
// Return the answers in order.
function ropesMet(n, p, ops) {
  const q = ops.length;
  const answers = [];
  caves = n;
  const under = new Int32Array(n + 1);
  up = new Int32Array(n + 1);
  heavy = new Int32Array(n + 1);
  top = new Int32Array(n + 1);
  pos = new Int32Array(n + 1);
  starts = new Int32Array(n + 1);
  stops = new Int32Array(n + 1);
  bend = new Int32Array(n + 1);
  pairKey = new Float64Array(131071);
  pairRopes = new Int32Array(131071);
  for (let v = n; v > 1; v--) {
    up[v] = p[v];
    under[v]++;
    under[p[v]] += under[v];
  }
  for (let v = 2; v <= n; v++) {
    if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
  }
  let places = 0;
  for (let h = 1; h <= n; h++) {
    if (top[h] != 0) continue;
    for (let v = h; v != 0; v = heavy[v]) {
      top[v] = h;
      pos[v] = ++places;
    }
  }
  for (let t = 0; t < q; t++) {
    let kind = ops[t][0], u = ops[t][1];
    if (kind == 1) {
      pass(u, ops[t][2], 1);
    } else if (kind == 2) {
      pass(ops[u - 1][1], ops[u - 1][2], -1);
    } else {
      met = 0;
      pass(u, ops[t][2], 0);
      answers.push(met);
    }
  }
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const need = [0, 3, 2, 3];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(ropesMet(n, p, ops).join("\n"));
