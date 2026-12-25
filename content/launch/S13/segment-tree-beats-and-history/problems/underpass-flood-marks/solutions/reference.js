const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

let top;
let second;
let marks;
let big;
let rest;
let many;
let fresh;

function pull(x) {
  let a = 2 * x, b = 2 * x + 1;
  marks[x] = marks[a] + marks[b];
  if (top[a] < top[b]) {
    a = 2 * x + 1;
    b = 2 * x;
  }
  top[x] = top[a];
  many[x] = many[a];
  let other = top[b];
  if (top[a] === top[b]) {
    many[x] += many[b];
    other = second[b];
  }
  second[x] = second[a] > other ? second[a] : other;
}

/* g for the largest group of block x, o for all others, e new marks for the largest group. */
function shift(x, g, o, e) {
  top[x] += g;
  second[x] += o;
  marks[x] += e * many[x];
  big[x] += g;
  rest[x] += o;
  fresh[x] += e;
}

function push(x) {
  let a = 2 * x, b = 2 * x + 1;
  let p = top[a], q = top[b];
  if (p >= q) shift(a, big[x], rest[x], fresh[x]);
  else shift(a, rest[x], rest[x], 0);
  if (q >= p) shift(b, big[x], rest[x], fresh[x]);
  else shift(b, rest[x], rest[x], 0);
  big[x] = 0;
  rest[x] = 0;
  fresh[x] = 0;
}

function change(x, lo, hi, l, r, v) {
  if (l <= lo && hi <= r) {
    if (top[x] + v <= 0) {
      shift(x, v, v, 0);
      return;
    }
    if (second[x] + v < 0) {
      shift(x, -top[x], v, 1);
      return;
    }
  }
  push(x);
  let mid = (lo + hi) >> 1;
  if (l <= mid) change(2 * x, lo, mid, l, r, v);
  if (r > mid) change(2 * x + 1, mid + 1, hi, l, r, v);
  pull(x);
}

function ask(x, lo, hi, l, r) {
  if (l <= lo && hi <= r) return marks[x];
  push(x);
  let mid = (lo + hi) >> 1;
  let answer = 0;
  if (l <= mid) answer += ask(2 * x, lo, mid, l, r);
  if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r);
  return answer;
}

// gaps: n digits. Each event is [1, l, r, v] or [2, l, r]. Return the answers.
function floodMarks(gaps, events) {
  const n = gaps.length;
  const q = events.length;
  let size = 1;
  while (size < n) size *= 2;
  top = new Float64Array(2 * size).fill(-1e15);
  second = new Float64Array(2 * size).fill(-1e15);
  marks = new Float64Array(2 * size);
  big = new Float64Array(2 * size);
  rest = new Float64Array(2 * size);
  many = new Int32Array(2 * size);
  fresh = new Int32Array(2 * size);
  for (let i = 0; i < n; i++) {
    top[size + i] = -Number(gaps[i]);
    many[size + i] = 1;
  }
  for (let x = size - 1; x > 0; x--) pull(x);
  const out = [];
  for (let e = 0; e < q; e++) {
    let l = events[e][1], r = events[e][2];
    if (events[e][0] === 1) change(1, 1, size, l, r, events[e][3]);
    else out.push(ask(1, 1, size, l, r));
  }
  return out;
}

const n = Number(data[0]), q = Number(data[1]);
const gaps = data[2];
let at = 3;
const events = [];
for (let i = 0; i < q; i++) {
  const size = (data[at] === "1" ? 4 : 3);
  events.push(data.slice(at, at + size).map(Number));
  at += size;
}
console.log(floodMarks(gaps, events).join("\n"));
