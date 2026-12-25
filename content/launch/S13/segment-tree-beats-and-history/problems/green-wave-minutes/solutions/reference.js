const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

let leaves = 0;
let height = 0;
let colour;
let step;
let turn;
let own;
let c0;
let c1;
let c2;
let debt;
let d0;
let d1;
let d2;

/* Turns all signals of block x by k steps. A start of colour 0, 1, 2 adds a, b, c to the debt. */
function turnBlock(x, k, a, b, c) {
  let p = c0[x], q = c1[x], r = c2[x];
  debt[x] += p * a + q * b + r * c;
  if (x >= leaves) {
    let i = x - leaves;
    own[i] += colour[i] === 0 ? a : colour[i] === 1 ? b : c;
    colour[i] = (colour[i] + k) % 3;
  }
  let s = turn[x];
  if (s === 0) {
    d0[x] += a;
    d1[x] += b;
    d2[x] += c;
  } else if (s === 1) {
    d0[x] += b;
    d1[x] += c;
    d2[x] += a;
  } else {
    d0[x] += c;
    d1[x] += a;
    d2[x] += b;
  }
  if (k === 1) {
    c0[x] = r;
    c1[x] = p;
    c2[x] = q;
  } else if (k === 2) {
    c0[x] = q;
    c1[x] = r;
    c2[x] = p;
  }
  turn[x] = (s + k) % 3;
}

function pull(x) {
  c0[x] = c0[2 * x] + c0[2 * x + 1];
  c1[x] = c1[2 * x] + c1[2 * x + 1];
  c2[x] = c2[2 * x] + c2[2 * x + 1];
  debt[x] = debt[2 * x] + debt[2 * x + 1];
}

function pushPath(leaf) {
  for (let h = height; h > 0; h--) {
    let x = leaf >> h;
    turnBlock(2 * x, turn[x], d0[x], d1[x], d2[x]);
    turnBlock(2 * x + 1, turn[x], d0[x], d1[x], d2[x]);
    turn[x] = 0;
    d0[x] = 0;
    d1[x] = 0;
    d2[x] = 0;
  }
}

/* Signal i is a start if its colour differs from that of signal i - 1. */
function setStep(i, value, t) {
  let change = (value !== 0 ? 1 : 0) - (step[i] !== 0 ? 1 : 0), x = leaves + i;
  step[i] = value;
  if (colour[i] === 0) c0[x] += change;
  if (colour[i] === 2) c2[x] += change;
  if (colour[i] === 1) {
    c1[x] += change;
    debt[x] += change * t;
  }
}

// lights: "R", "G" or "Y" of signals 1..n. Each event is [1, t, l, r, k] or [2, t, l, r]. Return the answers.
function greenWaves(lights, events) {
  const n = lights.length;
  const q = events.length;
  leaves = 2;
  height = 1;
  while (leaves < n + 2) {
    leaves *= 2;
    height++;
  }
  colour = new Int32Array(leaves);
  step = new Int32Array(leaves).fill(1);
  own = new Float64Array(leaves);
  turn = new Int32Array(2 * leaves);
  c0 = new Float64Array(2 * leaves);
  c1 = new Float64Array(2 * leaves);
  c2 = new Float64Array(2 * leaves);
  debt = new Float64Array(2 * leaves);
  d0 = new Float64Array(2 * leaves);
  d1 = new Float64Array(2 * leaves);
  d2 = new Float64Array(2 * leaves);
  for (let i = 1; i <= n; i++) {
    colour[i] = lights[i - 1] === 'R' ? 0 : lights[i - 1] === 'G' ? 1 : 2;
    if (i > 1) step[i] = (colour[i] - colour[i - 1] + 3) % 3;
    if (step[i] !== 0 && colour[i] === 0) c0[leaves + i] = 1;
    if (step[i] !== 0 && colour[i] === 1) c1[leaves + i] = 1;
    if (step[i] !== 0 && colour[i] === 2) c2[leaves + i] = 1;
  }
  for (let x = leaves - 1; x > 0; x--) pull(x);
  const out = [];
  for (let e = 0; e < q; e++) {
    let t = events[e][1], l = events[e][2], r = events[e][3];
    let a = leaves + l, b = leaves + r + 1;
    pushPath(a);
    pushPath(b);
    if (events[e][0] === 1) {
      let k = events[e][4];
      if (l > 1) setStep(l, (step[l] + k) % 3, t);
      if (r < n) setStep(r + 1, (step[r + 1] - k + 3) % 3, t);
      let one = k === 1 ? t : 0, two = k === 1 ? 0 : t;
      turnBlock(a, k, one, -t, two);
      while (a > 1) {
        if ((a ^ b) !== 1 && a !== b) {
          if (a % 2 === 0) turnBlock(a + 1, k, one, -t, two);
          if (b % 2 === 1) turnBlock(b - 1, k, one, -t, two);
        }
        a >>= 1;
        b >>= 1;
        pull(a);
        pull(b);
      }
    } else {
      let green = colour[l] === 1 ? 1 : 0;
      let late = own[l];
      while ((a ^ b) !== 1) {
        if (a % 2 === 0) {
          green += c1[a + 1];
          late += debt[a + 1];
        }
        if (b % 2 === 1) {
          green += c1[b - 1];
          late += debt[b - 1];
        }
        a >>= 1;
        b >>= 1;
      }
      out.push(green * t - late);
    }
  }
  return out;
}

const n = Number(data[0]), q = Number(data[1]);
const lights = data[2];
let at = 3;
const events = [];
for (let i = 0; i < q; i++) {
  const size = (data[at] === "1" ? 5 : 4);
  events.push(data.slice(at, at + size).map(Number));
  at += size;
}
console.log(greenWaves(lights, events).join("\n"));
