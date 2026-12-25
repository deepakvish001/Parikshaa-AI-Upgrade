const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let top, place, base, width;  // of a cave: the head of its chain, its place there; of a head: where its tree starts, its leaves

// Cuts the mine into heavy chains and returns the cells that all their trees need.
function cutIntoChains(n, p) {
  const under = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const len = new Int32Array(n + 1);
  top = new Int32Array(n + 1);
  place = new Int32Array(n + 1);
  base = new Int32Array(n + 1);
  width = new Int32Array(n + 1).fill(1);
  for (let v = n; v > 1; v--) under[p[v]] += under[v];
  for (let v = 2; v <= n; v++) {
    if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
  }
  for (let v = 1; v <= n; v++) {
    if (v > 1 && heavy[p[v]] == v) {
      top[v] = top[p[v]];
      place[v] = place[p[v]] + 1;
    } else {
      top[v] = v;
    }
    len[top[v]]++;
  }
  let cells = 0;
  for (let v = 1; v <= n; v++) {
    if (top[v] != v) continue;
    while (width[v] < len[v]) width[v] *= 2;
    base[v] = cells;
    cells += 2 * width[v];
  }
  return cells;
}
let total, goDown, goUp;  // of a block: coal added, the limit when it is crossed downwards, and upwards
let markA, markC;  // numbers set on the whole block and not yet passed to its halves, or -1
let load = 0, given = 0;

function cover(cell, k, a, c) {
  total[cell] = k * a;
  goDown[cell] = c;
  goUp[cell] = c;
  markA[cell] = a;
  markC[cell] = c;
}

function push(b, x, half) {
  if (markA[b + x] >= 0) {
    cover(b + 2 * x, half, markA[b + x], markC[b + x]);
    cover(b + 2 * x + 1, half, markA[b + x], markC[b + x]);
    markA[b + x] = -1;
  }
}

function paint(b, x, lo, hi, i, j, a, c) {
  if (i <= lo && hi <= j) {
    cover(b + x, hi - lo + 1, a, c);
    return;
  }
  let mid = (lo + hi) >> 1;
  push(b, x, mid - lo + 1);
  if (i <= mid) paint(b, 2 * x, lo, mid, i, j, a, c);
  if (j > mid) paint(b, 2 * x + 1, mid + 1, hi, i, j, a, c);
  let l = b + 2 * x, r = l + 1;
  total[b + x] = total[l] + total[r];
  goDown[b + x] = Math.min(goDown[l] + total[r], goDown[r]);
  goUp[b + x] = Math.min(goUp[r] + total[l], goUp[l]);
}

function ride(b, x, lo, hi, i, j, up) {
  if (i <= lo && hi <= j) {
    load = Math.min(load + total[b + x], up == 1 ? goUp[b + x] : goDown[b + x]);
    given += total[b + x];
    return;
  }
  let mid = (lo + hi) >> 1;
  push(b, x, mid - lo + 1);
  if (up == 1) {
    if (j > mid) ride(b, 2 * x + 1, mid + 1, hi, i, j, up);
    if (i <= mid) ride(b, 2 * x, lo, mid, i, j, up);
  } else {
    if (i <= mid) ride(b, 2 * x, lo, mid, i, j, up);
    if (j > mid) ride(b, 2 * x + 1, mid + 1, hi, i, j, up);
  }
}

// p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, a, c} or {2, u, v, x}.
// Return the answers of the lines of kind 2, in order.
function coalThrown(n, p, ops) {
  const q = ops.length;
  const answers = [];
  let cells = cutIntoChains(n, p);
  total = new Float64Array(cells);
  goDown = new Float64Array(cells).fill(1000000000000000);
  goUp = new Float64Array(cells).fill(1000000000000000);
  markA = new Int32Array(cells).fill(-1);
  markC = new Int32Array(cells);
  const from = new Int32Array(64);  // the pieces of the way down: chain, first place, last place
  const first = new Int32Array(64);
  const last = new Int32Array(64);
  for (let t = 0; t < q; t++) {
    let kind = ops[t][0], u = ops[t][1], v = ops[t][2], downs = 0;
    let a = ops[t][3], c = ops[t][4];
    if (kind == 2) {
      load = a;
      given = 0;
    }
    while (1 == 1) {
      let h = top[u], g = top[v];
      if (h != g && h < g) {
        from[downs] = g;
        first[downs] = 0;
        last[downs++] = place[v];
        v = p[g];
        continue;
      }
      let i = h == g ? place[v] : 0;
      if (h == g && place[u] < place[v]) {
        from[downs] = h;
        first[downs] = place[u];
        last[downs++] = place[v];
        break;
      }
      if (kind == 1) paint(base[h], 1, 0, width[h] - 1, i, place[u], a, c);
      else ride(base[h], 1, 0, width[h] - 1, i, place[u], 1);
      if (h == g) break;
      u = p[h];
    }
    for (let d = downs - 1; d >= 0; d--) {
      let h = from[d];
      if (kind == 1) paint(base[h], 1, 0, width[h] - 1, first[d], last[d], a, c);
      else ride(base[h], 1, 0, width[h] - 1, first[d], last[d], 0);
    }
    if (kind == 1) continue;
    answers.push(a + given - load);
  }
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const need = [0, 5, 4];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(coalThrown(n, p, ops).join("\n"));
