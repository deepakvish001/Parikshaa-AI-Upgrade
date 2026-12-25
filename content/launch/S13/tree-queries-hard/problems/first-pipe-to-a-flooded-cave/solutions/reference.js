const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let centre, away;  // at level * (caves + 1) + cave: the centre of the piece in which the cave lies, and how far it is
let depth, span;  // of a cave: its last level; of a centre: the farthest cave of its piece
let base, width;  // of a centre: where its tree starts, its leaves
let wet, crew, best;  // of a block: the distance of its nearest flooded cave, the cost of its quickest crew, its best pair
let many, heap;  // of a leaf: its flooded caves, the root of the heap of its crews
let cost, line, one, two, tall;  // of a node of a heap: its cost, the line in which the crew came, its children
let gone;  // of a line: 1 when its crew went home
let crown;  // the best pair over all centres
let caves = 0, none = 0, roundUp = 0, nodes = 0;

// Joins two heaps with the smallest cost on top.
function join(a, b) {
  if (a == 0) return b;
  if (b == 0) return a;
  if (cost[a] > cost[b]) return join(b, a);
  two[a] = join(two[a], b);
  if (tall[one[a]] < tall[two[a]]) {
    let x = one[a];
    one[a] = two[a];
    two[a] = x;
  }
  tall[a] = tall[two[a]] + 1;
  return a;
}

function smaller(a, b) {
  return a < b ? a : b;
}

// Something changed at the distance y from the centre c.
function refresh(c, y) {
  let b = base[c], x = width[c] + y;
  let cell = b + x;
  while (heap[cell] != 0 && gone[line[heap[cell]]] == 1) heap[cell] = join(one[heap[cell]], two[heap[cell]]);
  wet[cell] = many[cell] > 0 ? y : none;
  crew[cell] = heap[cell] != 0 ? cost[heap[cell]] : none;
  best[cell] = wet[cell] + crew[cell];
  for (x >>= 1; x > 0; x >>= 1) {
    cell = b + x;
    let near = b + 2 * x, far = b + 2 * x + 1;
    let w = smaller(wet[near], wet[far]), g = smaller(crew[near], crew[far]);
    let k = smaller(wet[near] + crew[far], smaller(best[near], best[far]));
    if (wet[cell] == w && crew[cell] == g && best[cell] == k) return;
    wet[cell] = w;
    crew[cell] = g;
    best[cell] = k;
  }
  x = roundUp + c;
  crown[x] = best[b + 1];
  for (x >>= 1; x > 0; x >>= 1) crown[x] = smaller(crown[2 * x], crown[2 * x + 1]);
}

// Splits the mine at centres, all pieces of one level at once.
function split(n, up) {
  const cut = new Int32Array(n + 1);
  const live = new Int32Array(n + 1);
  const under = new Int32Array(n + 1);
  const head = new Int32Array(n + 1);
  const mid = new Int32Array(n + 1);
  let left = n;
  for (let i = 0; i < n; i++) live[i] = i + 1;
  cut[0] = 1;
  for (let level = 0; left > 0; level++) {
    let at = level * (n + 1);
    for (let i = 0; i < left; i++) under[live[i]] = 1;
    for (let i = left - 1; i >= 0; i--) {
      let v = live[i];
      if (cut[up[v]] == 0) under[up[v]] += under[v];
    }
    for (let i = 0; i < left; i++) {
      let v = live[i];
      head[v] = cut[up[v]] == 1 ? v : head[up[v]];
      if (2 * under[v] >= under[head[v]]) mid[head[v]] = v;  // the last one is the centre
      away[at + v] = -1;
    }
    for (let i = 0; i < left; i++) {
      let v = live[i];
      if (head[v] != v) continue;
      let d = 0;
      for (let x = mid[v]; x != v; x = up[x]) away[at + x] = d++;
      away[at + v] = d;
    }
    let rest = 0;
    for (let i = 0; i < left; i++) {
      let v = live[i];
      let c = mid[head[v]];
      centre[at + v] = c;
      if (away[at + v] < 0) away[at + v] = away[at + up[v]] + 1;
      if (away[at + v] > span[c]) span[c] = away[at + v];
      depth[v] = level;
    }
    for (let i = 0; i < left; i++) {
      let v = live[i];
      if (centre[at + v] == v) {
        cut[v] = 1;
      } else {
        live[rest++] = v;
      }
    }
    left = rest;
  }
}

// p[i] is the cave from which cave i was dug. ops[i] is {1, v, a, r}, {2, v}, {3, v} or {4, v}.
// Return the answers in order.
function firstPumping(n, p, ops) {
  const q = ops.length;
  const answers = [];
  caves = n;
  none = 1050000000;
  centre = new Int32Array(17 * (n + 1));
  away = new Int32Array(17 * (n + 1));
  depth = new Int32Array(n + 1);
  span = new Int32Array(n + 1);
  const up = new Int32Array(n + 1);
  for (let v = 2; v <= n; v++) up[v] = p[v];
  split(n, up);
  base = new Int32Array(n + 1);
  width = new Int32Array(n + 1);
  let cells = 0;
  for (let c = 1; c <= n; c++) {
    width[c] = 1;
    while (width[c] <= span[c]) width[c] *= 2;
    base[c] = cells;
    cells += 2 * width[c];
  }
  wet = new Int32Array(cells);
  crew = new Int32Array(cells);
  best = new Int32Array(cells);
  many = new Int32Array(cells);
  heap = new Int32Array(cells);
  wet.fill(none, 0, cells);
  crew.fill(none, 0, cells);
  best.fill(2 * none, 0, cells);
  roundUp = 1;
  while (roundUp <= n) roundUp *= 2;
  crown = new Int32Array(2 * roundUp);
  crown.fill(2 * none, 0, 2 * roundUp);
  cost = new Int32Array(17 * q + 1);
  line = new Int32Array(17 * q + 1);
  one = new Int32Array(17 * q + 1);
  two = new Int32Array(17 * q + 1);
  tall = new Int32Array(17 * q + 1);
  gone = new Int32Array(q);
  nodes = 0;
  const here = new Int32Array(n + 1);  // the line in which the crew of a cave came
  for (let t = 0; t < q; t++) {
    let kind = ops[t][0], v = ops[t][1];
    if (kind == 1) here[v] = t;
    if (kind == 2) gone[here[v]] = 1;
    let a = ops[here[v]][2], r = ops[here[v]][3];
    for (let level = 0; level <= depth[v]; level++) {
      let c = centre[level * (n + 1) + v], d = away[level * (n + 1) + v];
      if (kind > 2) {
        many[base[c] + width[c] + d] += kind == 3 ? 1 : -1;
        refresh(c, d);
        continue;
      }
      if (d > r) continue;
      let y = smaller(r - d, span[c]);  // the pipe that is left at the centre
      if (kind == 1) {
        let cell = base[c] + width[c] + y;
        nodes++;
        cost[nodes] = a + d;
        line[nodes] = t;
        tall[nodes] = 1;
        heap[cell] = join(heap[cell], nodes);
      }
      refresh(c, y);
    }
    answers.push(crown[1] < none ? crown[1] : -1);
  }
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const need = [0, 4, 2, 2, 2];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(firstPumping(n, p, ops).join("\n"));
