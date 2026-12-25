const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let up, heavy, top, place;  // of a cave: where it was dug from, the next cave of its chain, the head of its chain, its place there
let base, width, lane;  // of a head: where its tree starts, its leaves; of a leaf: its cave
let many, side, seat;  // of a cave: how many side caves it has, where their contest starts; of a side cave: its seat
let win;  // the contests of the side caves: the winner of cave v is at side[v] + 1
let lead, extra;  // of a block: its smallest lead, and what was added to the whole block
let step = 0;  // a key is pull * step - number, so a larger key is the cave that the smoke prefers

function pullUp(b, x) {
  let near = lead[b + 2 * x], other = lead[b + 2 * x + 1];
  lead[b + x] = (near < other ? near : other) + extra[b + x];
}

// The leads at the places i..j of the chain with head h grow by x.
function addLead(h, i, j, x) {
  let b = base[h], l = width[h] + i, r = width[h] + j;
  let lo = l >> 1, hi = r >> 1;
  while (l <= r) {
    if ((l & 1) == 1) {
      lead[b + l] += x;
      extra[b + l] += x;
      l++;
    }
    if ((r & 1) == 0) {
      lead[b + r] += x;
      extra[b + r] += x;
      r--;
    }
    l >>= 1;
    r >>= 1;
  }
  while (lo > 0) {
    pullUp(b, lo);
    if (hi != lo) pullUp(b, hi);
    lo >>= 1;
    hi >>= 1;
  }
}

// The key of the side cave c grows by x.
function changeSide(c, x) {
  let v = up[c];
  let s = side[v], i = many[v] + seat[c];
  let before = win[s + 1];
  win[s + i] += x;
  for (i >>= 1; i > 0; i >>= 1) {
    let one = win[s + 2 * i], two = win[s + 2 * i + 1];
    win[s + i] = one > two ? one : two;
  }
  if (win[s + 1] != before) addLead(top[v], place[v], place[v], before - win[s + 1]);
}

// All keys at the places i..j of the chain with head h grow by x.
function change(h, i, j, x) {
  let start = i > 0 ? i - 1 : 0;
  if (start < j) addLead(h, start, j - 1, x);
  if (i == 0 && h != 1) changeSide(h, x);
}

function stopOf(v) {
  while (true) {
    let b = base[top[v]], size = width[top[v]];
    let x = size + place[v];
    let above = 0;  // what was added to the blocks around block x
    for (let y = x >> 1; y > 0; y >>= 1) above += extra[b + y];
    while (lead[b + x] + above >= 0) {  // go right to a block with a negative lead
      while ((x & 1) == 1) {
        x >>= 1;
        above -= extra[b + x];
      }
      x++;
    }
    while (x < size) {  // and to its first cave with a negative lead
      above += extra[b + x];
      x *= 2;
      if (lead[b + x] + above >= 0) x++;
    }
    v = lane[b + x];
    if (heavy[v] == 0) return v;
    let rest = win[side[v] + 1] % step;
    v = (rest > 0 ? step - rest : -rest);
  }
}

// p[i] is the cave from which cave i was dug, a[i] its pull at the start. ops[i] is {1, u, v, x}, {2, v, x} or {3, v}.
// Return the answers in order.
function smokeStops(n, p, a, ops) {
  const q = ops.length;
  const answers = [];
  step = n + 1;
  let far = 4000000000000000;
  const under = new Int32Array(n + 1);
  const len = new Int32Array(n + 1);
  up = new Int32Array(n + 1);
  heavy = new Int32Array(n + 1);
  top = new Int32Array(n + 1);
  place = new Int32Array(n + 1);
  base = new Int32Array(n + 1);
  width = new Int32Array(n + 1);
  many = new Int32Array(n + 1);
  side = new Int32Array(n + 1);
  seat = new Int32Array(n + 1);
  for (let v = n; v > 0; v--) {
    under[v]++;
    if (v > 1) {
      up[v] = p[v];
      under[p[v]] += under[v];
    }
  }
  for (let v = 2; v <= n; v++) {
    if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
  }
  for (let v = 1; v <= n; v++) {
    if (v > 1 && heavy[p[v]] == v) {
      top[v] = top[p[v]];
      place[v] = place[p[v]] + 1;
    } else {
      top[v] = v;
      if (v > 1) seat[v] = many[p[v]]++;
    }
    len[top[v]]++;
  }
  let cells = 0, seats = 0;
  for (let v = 1; v <= n; v++) {
    side[v] = seats;
    seats += 2 * many[v];
    if (top[v] != v) continue;
    width[v] = 1;
    while (width[v] < len[v]) width[v] *= 2;
    base[v] = cells;
    cells += 2 * width[v];
  }
  win = new Float64Array(seats + 2);
  lead = new Float64Array(cells);
  extra = new Float64Array(cells);
  lane = new Int32Array(cells);
  lead.fill(far, 0, cells);
  for (let v = 2; v <= n; v++) {
    if (top[v] == v) win[side[p[v]] + many[p[v]] + seat[v]] = a[v] * step - v;
  }
  for (let v = 1; v <= n; v++) {
    let s = side[v], x = base[top[v]] + width[top[v]] + place[v];
    for (let i = many[v] - 1; i > 0; i--) win[s + i] = win[s + 2 * i] > win[s + 2 * i + 1] ? win[s + 2 * i] : win[s + 2 * i + 1];
    lane[x] = v;
    if (heavy[v] == 0) {
      lead[x] = -far;  // the smoke stops here at the latest
    } else if (many[v] > 0) {
      lead[x] = a[heavy[v]] * step - heavy[v] - win[s + 1];
    }
  }
  for (let v = 1; v <= n; v++) {
    if (top[v] != v) continue;
    for (let x = width[v] - 1; x > 0; x--) pullUp(base[v], x);
  }
  for (let t = 0; t < q; t++) {
    let u = ops[t][1], v = ops[t][2];
    if (ops[t][0] == 1) {
      let x = ops[t][3] * step;
      while (top[u] != top[v]) {
        if (top[u] < top[v]) {
          let w = u;
          u = v;
          v = w;
        }
        change(top[u], 0, place[u], x);
        u = up[top[u]];
      }
      let i = place[u] < place[v] ? place[u] : place[v];
      change(top[u], i, place[u] + place[v] - i, x);
    } else if (ops[t][0] == 2) {
      change(top[u], place[u], place[u], v * step);
    } else {
      answers.push(stopOf(u));
    }
  }
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const a = [0, ...data.slice(at, at + n)];
at += n;
const need = [0, 4, 3, 2];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(smokeStops(n, p, a, ops).join("\n"));
