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
let high;  // the maximum of a block
let down, up;  // turns in the lower half after the upper half was passed, and in the upper half after the lower one
let needle = 0, turns = 0;

// Turns on the way down through block x when the needle starts at h.
function countDown(b, x, size, h) {
  let found = 0;
  while (x < size) {
    if (high[b + 2 * x] > h) {
      found += down[b + x];
      x = 2 * x;
    } else {
      x = 2 * x + 1;
    }
  }
  return high[b + x] > h ? found + 1 : found;
}

// The same on the way up.
function countUp(b, x, size, h) {
  let found = 0;
  while (x < size) {
    if (high[b + 2 * x + 1] > h) {
      found += up[b + x];
      x = 2 * x + 1;
    } else {
      x = 2 * x;
    }
  }
  return high[b + x] > h ? found + 1 : found;
}

function refresh(b, x, size) {
  let near = high[b + 2 * x], far = high[b + 2 * x + 1];
  high[b + x] = near > far ? near : far;
  down[b + x] = countDown(b, 2 * x + 1, size, near);
  up[b + x] = countUp(b, 2 * x, size, far);
}

// Passes the places i..j that lie in block x (places lo..hi).
function walk(b, x, size, lo, hi, i, j, upwards) {
  if (j < lo || hi < i || high[b + x] <= needle) return;
  if (i <= lo && hi <= j) {
    turns += upwards == 1 ? countUp(b, x, size, needle) : countDown(b, x, size, needle);
    needle = high[b + x];
    return;
  }
  let mid = (lo + hi) >> 1;
  if (upwards == 1) {
    walk(b, 2 * x + 1, size, mid + 1, hi, i, j, upwards);
    walk(b, 2 * x, size, lo, mid, i, j, upwards);
  } else {
    walk(b, 2 * x, size, lo, mid, i, j, upwards);
    walk(b, 2 * x + 1, size, mid + 1, hi, i, j, upwards);
  }
}

// p[i] is the cave from which cave i was dug, a[i] the gas level of cave i. ops[i] is {1, v, y} or {2, u, v, h}.
// Return the answers of the lines of kind 2, in order.
function gaugeTurns(n, p, a, ops) {
  const q = ops.length;
  const answers = [];
  let cells = cutIntoChains(n, p);
  high = new Int32Array(cells).fill(-1);
  down = new Int32Array(cells);
  up = new Int32Array(cells);
  for (let v = 1; v <= n; v++) high[base[top[v]] + width[top[v]] + place[v]] = a[v];
  for (let v = 1; v <= n; v++) {
    if (top[v] != v) continue;
    for (let x = width[v] - 1; x > 0; x--) refresh(base[v], x, width[v]);
  }
  const from = new Int32Array(64);  // the pieces of the way down: chain, first place, last place
  const first = new Int32Array(64);
  const last = new Int32Array(64);
  for (let t = 0; t < q; t++) {
    let u = ops[t][1], v = ops[t][2];
    if (ops[t][0] == 1) {
      let b = base[top[u]], size = width[top[u]];
      let x = size + place[u];
      high[b + x] = v;
      for (x >>= 1; x > 0; x >>= 1) refresh(b, x, size);
      continue;
    }
    needle = ops[t][3];
    turns = 0;
    let pieces = 0;
    while (top[u] != top[v]) {
      let h = top[u], g = top[v];
      if (h > g) {
        walk(base[h], 1, width[h], 0, width[h] - 1, 0, place[u], 1);
        u = p[h];
      } else {
        from[pieces] = g;
        first[pieces] = 0;
        last[pieces++] = place[v];
        v = p[g];
      }
    }
    let h = top[u];
    if (place[u] >= place[v]) {
      walk(base[h], 1, width[h], 0, width[h] - 1, place[v], place[u], 1);
    } else {
      from[pieces] = h;
      first[pieces] = place[u];
      last[pieces++] = place[v];
    }
    for (let d = pieces - 1; d >= 0; d--) {
      let g = from[d];
      walk(base[g], 1, width[g], 0, width[g] - 1, first[d], last[d], 0);
    }
    answers.push(turns);
  }
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const a = [0, ...data.slice(at, at + n)];
at += n;
const need = [0, 3, 4];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(gaugeTurns(n, p, a, ops).join("\n"));
