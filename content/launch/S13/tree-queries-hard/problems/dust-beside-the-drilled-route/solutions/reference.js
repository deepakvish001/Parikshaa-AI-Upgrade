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
let turnsAt, tops;  // Fenwick trees: route differences, and additions to whole parts

function add(tree, n, i, x) {
  for (; i <= n; i += i & -i) tree[i] += x;
}

function prefix(tree, i) {
  let s = 0;
  for (; i > 0; i &= i - 1) s += tree[i];
  return s;
}

function wholePart(n, w, x) {
  add(tops, n, first[w], x);
  add(tops, n, first[w] + under[w], -x);
}

// The dust in all caves from cave 1 down to w.
function fromMouth(w) {
  if (w == 0) return 0;
  let drilled = prefix(turnsAt, first[w] + under[w] - 1) - prefix(turnsAt, first[w] - 1);
  return prefix(tops, first[w]) - drilled;
}

// p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, x} or {2, u, v}.
// Return the answers of the lines of kind 2, in order.
function dustOnRoute(n, p, ops) {
  const q = ops.length;
  const answers = [];
  numberCaves(n, p);
  turnsAt = new Float64Array(n + 2);
  tops = new Float64Array(n + 2);
  for (let t = 0; t < q; t++) {
    let a = ops[t][1], b = ops[t][2], u = a, v = b;
    while (top[u] != top[v]) {
      if (top[u] > top[v]) u = p[top[u]];
      else v = p[top[v]];
    }
    let high = u < v ? u : v;  // the highest cave of the route
    let above = p[high];
    if (ops[t][0] == 1) {
      let x = ops[t][3];
      add(turnsAt, n, first[a], x);
      add(turnsAt, n, first[b], x);
      add(turnsAt, n, first[high], -x);
      wholePart(n, high, x);
      if (above > 0) add(turnsAt, n, first[above], -x);
      if (above > 0) wholePart(n, above, x);
      continue;
    }
    answers.push(fromMouth(a) + fromMouth(b) - fromMouth(high) - fromMouth(above));
  }
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const need = [0, 4, 3];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(dustOnRoute(n, p, ops).join("\n"));
