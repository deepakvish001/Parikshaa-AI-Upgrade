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
let men, metres, ways;  // of a block of a chain: miners that join there, its length, their metres inside it
let everyone = 0;  // the sum of the ways of all miners from cave 1

// Leaf v has changed: compute its ways and all blocks above it again.
function refresh(v) {
  let b = base[top[v]], x = width[top[v]] + place[v];
  let old = ways[b + 1];
  ways[b + x] = men[b + x] * metres[b + x];
  for (x >>= 1; x > 0; x >>= 1) {
    let l = b + 2 * x;
    men[b + x] = men[l] + men[l + 1];
    metres[b + x] = metres[l] + metres[l + 1];
    ways[b + x] = ways[l] + ways[l + 1] + metres[l] * men[l + 1];
  }
  everyone += ways[b + 1] - old;
}

// p[i] is the cave above cave i, w[i] the starting length of the tunnel between them. ops[i] is {1, v, x}, {2, v, y} or {3, v}.
// Return the answers of the lines of kind 3, in order.
function totalWalk(n, p, w, ops) {
  const q = ops.length;
  const answers = [];
  let cells = cutIntoChains(n, p);
  men = new Float64Array(cells);
  metres = new Float64Array(cells);
  ways = new Float64Array(cells);
  for (let v = 2; v <= n; v++) metres[base[top[v]] + width[top[v]] + place[v]] = w[v];
  for (let v = 1; v <= n; v++) {
    if (top[v] != v) continue;
    for (let x = width[v] - 1; x > 0; x--) metres[base[v] + x] = metres[base[v] + 2 * x] + metres[base[v] + 2 * x + 1];
  }
  let crowd = 0;
  everyone = 0;
  for (let t = 0; t < q; t++) {
    let v = ops[t][1];
    if (ops[t][0] == 1) {
      crowd += ops[t][2];
      for (; v > 0; v = p[top[v]]) {
        men[base[top[v]] + width[top[v]] + place[v]] += ops[t][2];
        refresh(v);
      }
      continue;
    }
    if (ops[t][0] == 2) {
      metres[base[top[v]] + width[top[v]] + place[v]] = ops[t][2];
      refresh(v);
      continue;
    }
    let way = 0, shared = 0;
    for (; v > 0; v = p[top[v]]) {
      let b = base[top[v]], x = width[top[v]] + place[v];
      let here = men[b + x], length = metres[b + x], inside = ways[b + x], below = 0;
      for (; x > 1; x >>= 1) {
        if (x % 2 == 0) {
          below += men[b + x + 1];
          continue;
        }
        let l = b + x - 1;
        inside += ways[l] + metres[l] * here;
        here += men[l];
        length += metres[l];
      }
      shared += inside + length * below;
      way += length;
    }
    answers.push(crowd * way + everyone - 2 * shared);
  }
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const w = [0, 0, ...data.slice(at, at + n - 1)];
at += n - 1;
const need = [0, 3, 3, 2];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(totalWalk(n, p, w, ops).join("\n"));
