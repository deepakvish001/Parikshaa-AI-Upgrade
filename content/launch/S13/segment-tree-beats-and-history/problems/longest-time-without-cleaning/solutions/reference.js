const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

let grow;
let fix;
let wake;
let last;
let small;
let second;
let above;
let many;
let live;

/* The sum of a block with one common last cleaning, and the minute when it stops being a straight line. */
function refresh(x) {
  if (live[x] === 1) {
    grow[x] = many[x];
    fix[x] = above[x] - many[x] * last[x];
    wake[x] = last[x] + second[x];
  } else {
    grow[x] = 0;
    fix[x] = above[x] + (many[x] > 0 ? many[x] * small[x] : 0);
    wake[x] = last[x] + small[x];
  }
}

function pull(x) {
  let a = 2 * x, b = 2 * x + 1;
  if (last[a] < 0 || last[a] !== last[b]) {
    last[x] = -1;
    grow[x] = grow[a] + grow[b];
    fix[x] = fix[a] + fix[b];
    wake[x] = wake[a] < wake[b] ? wake[a] : wake[b];
    return;
  }
  let p = live[a] === 1 ? -1 : small[a], q = live[b] === 1 ? -1 : small[b];
  if (p > q) {
    a = 2 * x + 1;
    b = 2 * x;
    let keep = p;
    p = q;
    q = keep;
  }
  last[x] = last[a];
  small[x] = small[a];
  live[x] = live[a];
  many[x] = many[a];
  above[x] = above[a] + above[b];
  if (p === q) {
    many[x] += many[b];
    q = second[b];
  } else if (many[b] > 0) {
    above[x] += many[b] * q;
  }
  second[x] = second[a] < q ? second[a] : q;
  refresh(x);
}

function push(x) {
  if (last[x] < 0) return;
  let a = 2 * x, b = 2 * x + 1;
  let p = live[a] === 1 ? -1 : small[a], q = live[b] === 1 ? -1 : small[b];
  if (p <= q) {
    small[a] = small[x];
    live[a] = live[x];
  }
  if (q <= p) {
    small[b] = small[x];
    live[b] = live[x];
  }
  last[a] = last[x];
  last[b] = last[x];
  refresh(a);
  refresh(b);
}

function advance(x, now) {
  if (last[x] >= 0 && last[x] + second[x] > now) {
    live[x] = 1;
    refresh(x);
    return;
  }
  push(x);
  if (wake[2 * x] <= now) advance(2 * x, now);
  if (wake[2 * x + 1] <= now) advance(2 * x + 1, now);
  pull(x);
}

function clean(x, lo, hi, l, r, now) {
  if (l <= lo && hi <= r && last[x] >= 0) {
    if (live[x] === 1) {
      live[x] = 0;
      small[x] = now - last[x];
    }
    last[x] = now;
    refresh(x);
    return;
  }
  push(x);
  let mid = (lo + hi) >> 1;
  if (l <= mid) clean(2 * x, lo, mid, l, r, now);
  if (r > mid) clean(2 * x + 1, mid + 1, hi, l, r, now);
  pull(x);
}

function ask(x, lo, hi, l, r, now) {
  if (l <= lo && hi <= r) return grow[x] * now + fix[x];
  push(x);
  let mid = (lo + hi) >> 1;
  let answer = 0;
  if (l <= mid) answer += ask(2 * x, lo, mid, l, r, now);
  if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r, now);
  return answer;
}

// old: n digits. Each event is [1, t, l, r] or [2, t, l, r]. Return the answers.
function drySpells(old, events) {
  const n = old.length;
  const q = events.length;
  let size = 1;
  while (size < n) size *= 2;
  grow = new Float64Array(2 * size);
  fix = new Float64Array(2 * size);
  wake = new Float64Array(2 * size).fill(1e15);
  last = new Float64Array(2 * size);
  small = new Float64Array(2 * size).fill(1e15);
  second = new Float64Array(2 * size).fill(1e15);
  above = new Float64Array(2 * size);
  many = new Int32Array(2 * size);
  live = new Int32Array(2 * size);
  for (let i = 0; i < n; i++) {
    small[size + i] = Number(old[i]);
    many[size + i] = 1;
    refresh(size + i);
  }
  for (let x = size - 1; x > 0; x--) pull(x);
  const out = [];
  for (let e = 0; e < q; e++) {
    let now = events[e][1], l = events[e][2], r = events[e][3];
    if (wake[1] <= now) advance(1, now);
    if (events[e][0] === 1) clean(1, 1, size, l, r, now);
    else out.push(ask(1, 1, size, l, r, now));
  }
  return out;
}

const n = Number(data[0]), q = Number(data[1]);
const old = data[2];
let at = 3;
const events = [];
for (let i = 0; i < q; i++) {
  const size = 4;
  events.push(data.slice(at, at + size).map(Number));
  at += size;
}
console.log(drySpells(old, events).join("\n"));
