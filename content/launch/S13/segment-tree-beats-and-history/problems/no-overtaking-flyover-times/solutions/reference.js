const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

let length;
let ordered;
let first;
let last;
let total;
let put;
let more;

function assign(x, v) {
  first[x] = v;
  last[x] = v;
  put[x] = v;
  total[x] = v * length[x];
  ordered[x] = 1;
  more[x] = 0;
}

function add(x, v) {
  first[x] += v;
  last[x] += v;
  total[x] += v * length[x];
  more[x] += v;
}

function push(x) {
  if (put[x] >= 0) {
    assign(2 * x, put[x]);
    assign(2 * x + 1, put[x]);
    put[x] = -1;
  }
  if (more[x] > 0) {
    add(2 * x, more[x]);
    add(2 * x + 1, more[x]);
    more[x] = 0;
  }
}

function pull(x) {
  let a = 2 * x, b = 2 * x + 1;
  first[x] = first[a];
  last[x] = last[b];
  total[x] = total[a] + total[b];
  ordered[x] = ordered[a] === 1 && ordered[b] === 1 && last[a] <= first[b] ? 1 : 0;
}

/* slow: the latest time before this block. Returns the latest time after it. */
function follow(x, lo, hi, l, r, slow) {
  if (l <= lo && hi <= r && ordered[x] === 1) {
    if (slow <= first[x]) return last[x];
    if (slow >= last[x]) {
      assign(x, slow);
      return slow;
    }
  }
  push(x);
  let mid = (lo + hi) >> 1;
  if (l <= mid) slow = follow(2 * x, lo, mid, l, r, slow);
  if (r > mid) slow = follow(2 * x + 1, mid + 1, hi, l, r, slow);
  pull(x);
  return slow;
}

function delay(x, lo, hi, l, r, v) {
  if (l <= lo && hi <= r) {
    add(x, v);
    return;
  }
  push(x);
  let mid = (lo + hi) >> 1;
  if (l <= mid) delay(2 * x, lo, mid, l, r, v);
  if (r > mid) delay(2 * x + 1, mid + 1, hi, l, r, v);
  pull(x);
}

function ask(x, lo, hi, l, r) {
  if (l <= lo && hi <= r) return total[x];
  push(x);
  let mid = (lo + hi) >> 1;
  let answer = 0;
  if (l <= mid) answer += ask(2 * x, lo, mid, l, r);
  if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r);
  return answer;
}

// gaps: n digits. Each event is [1, l, r], [2, l, r, v] or [3, l, r]. Return the answers.
function exitTimes(gaps, events) {
  const n = gaps.length;
  const q = events.length;
  let size = 1;
  while (size < n) size *= 2;
  length = new Int32Array(2 * size).fill(1);
  ordered = new Int32Array(2 * size).fill(1);
  first = new Float64Array(2 * size);
  last = new Float64Array(2 * size);
  total = new Float64Array(2 * size);
  put = new Float64Array(2 * size).fill(-1);
  more = new Float64Array(2 * size);
  let now = 0;
  for (let i = 0; i < size; i++) {
    if (i < n) now += Number(gaps[i]);
    first[size + i] = now;
    last[size + i] = now;
    total[size + i] = now;
  }
  for (let x = size - 1; x > 0; x--) {
    length[x] = 2 * length[2 * x];
    pull(x);
  }
  const out = [];
  for (let e = 0; e < q; e++) {
    let l = events[e][1], r = events[e][2];
    if (events[e][0] === 1) follow(1, 1, size, l, r, -1);
    else if (events[e][0] === 2) delay(1, 1, size, l, r, events[e][3]);
    else out.push(ask(1, 1, size, l, r));
  }
  return out;
}

const n = Number(data[0]), q = Number(data[1]);
const gaps = data[2];
let at = 3;
const events = [];
for (let i = 0; i < q; i++) {
  const size = (data[at] === "2" ? 4 : 3);
  events.push(data.slice(at, at + size).map(Number));
  at += size;
}
console.log(exitTimes(gaps, events).join("\n"));
