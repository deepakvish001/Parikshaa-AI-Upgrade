const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let under, top, first;  // of a cave: caves in its part (with itself), the head of its chain, its number in the walk order

// Numbers the caves 1..n so that a chain and the part below a cave are both blocks.
function numberCaves(n, p) {
  under = new Int32Array(n + 1).fill(1);
  top = new Int32Array(n + 1);
  first = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const free = new Int32Array(n + 1);
  under[0] = 0;
  for (let v = n; v > 1; v--) under[p[v]] += under[v];
  for (let v = 2; v <= n; v++) {
    if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
  }
  for (let v = 1; v <= n; v++) {
    top[v] = v;
    if (v > 1 && heavy[p[v]] == v) {
      top[v] = top[p[v]];
      first[v] = first[p[v]] + 1;
    } else if (v > 1) {
      first[v] = free[p[v]];
      free[p[v]] += under[v];
    }
    free[v] = first[v] + 1 + under[heavy[v]];
  }
}
let depth, one, two;  // depth of a cave; the two crews of the farthest pair of a block, 0 for an empty block
let key, reach;  // delay plus depth of a crew; the length of the farthest pair of a block
let lowest, logs;  // lowest[k * (n + 1) + i]: the least depth of a parent among 2^k caves in walk order from i on
let span = 0;

// Delay of i + distance + delay of j.
function gap(i, j) {
  if (i == j) return 2 * (key[i] - depth[i]);
  let x = first[i], y = first[j];
  if (x > y) {
    x = first[j];
    y = first[i];
  }
  let k = logs[y - x];
  let m = lowest[k * span + x + 1], other = lowest[k * span + y + 1 - (1 << k)];
  if (other < m) m = other;
  return key[i] + key[j] - 2 * m;
}

// Writes the farthest pair of the blocks x and y together into block z.
function join(x, y, z) {
  let i = one[x], j = two[x], k = one[y], l = two[y];
  let left = i, right = j;
  let best = reach[x];
  if (i == 0 || (k > 0 && reach[y] > best)) {
    left = k;
    right = l;
    best = reach[y];
  }
  if (i > 0 && k > 0) {
    for (let s = 0; s < 4; s++) {
      let g = s < 2 ? i : j, h = s % 2 == 0 ? k : l;
      let d = gap(g, h);
      if (d > best) {
        best = d;
        left = g;
        right = h;
      }
    }
  }
  one[z] = left;
  two[z] = right;
  reach[z] = best;
}

// p[i] is the cave from which cave i was dug, a[i] the starting delay of crew i. ops[i] is {1, i, y} or {2, l, r}.
// Return the answers of the lines of kind 2, in order.
function earliestMeeting(n, p, a, ops) {
  const q = ops.length;
  const answers = [];
  numberCaves(n, p);
  span = n + 1;
  depth = new Int32Array(n + 1);
  logs = new Int32Array(n + 2);
  for (let i = 2; i <= n; i++) logs[i] = logs[i >> 1] + 1;
  let levels = logs[n] + 1;
  lowest = new Int32Array(levels * (n + 1));
  for (let v = 2; v <= n; v++) depth[v] = depth[p[v]] + 1;
  for (let v = 2; v <= n; v++) lowest[first[v]] = depth[v] - 1;
  for (let k = 1; k < levels; k++) {
    for (let i = 1; i + (1 << k) - 1 <= n; i++) {
      let x = lowest[(k - 1) * span + i], y = lowest[(k - 1) * span + i + (1 << (k - 1))];
      lowest[k * span + i] = x < y ? x : y;
    }
  }
  let width = 1;
  while (width < n + 1) width *= 2;
  key = new Float64Array(n + 1);
  one = new Int32Array(2 * width + 1);
  two = new Int32Array(2 * width + 1);
  reach = new Float64Array(2 * width + 1);
  for (let i = 1; i <= n; i++) {
    key[i] = a[i] + depth[i];
    one[width + i] = i;
    two[width + i] = i;
    reach[width + i] = gap(i, i);
  }
  for (let x = width - 1; x > 0; x--) join(2 * x, 2 * x + 1, x);
  let far = 2 * width;  // the block that collects an alarm
  for (let t = 0; t < q; t++) {
    if (ops[t][0] == 1) {
      let i = ops[t][1];
      key[i] = ops[t][2] + depth[i];
      reach[width + i] = gap(i, i);
      for (let x = (width + i) >> 1; x > 0; x >>= 1) join(2 * x, 2 * x + 1, x);
      continue;
    }
    one[far] = 0;
    let l = width + ops[t][1], r = width + ops[t][2] + 1;
    while (l < r) {
      if (l % 2 == 1) join(far, l++, far);
      if (r % 2 == 1) join(far, --r, far);
      l >>= 1;
      r >>= 1;
    }
    answers.push((reach[far] + reach[far] % 2) / 2);
  }
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const a = [0, ...data.slice(at, at + n)];
at += n;
const need = [0, 3, 3];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(earliestMeeting(n, p, a, ops).join("\n"));
