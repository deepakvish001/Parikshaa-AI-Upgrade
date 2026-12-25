const lines = require("fs").readFileSync(0, "utf8").split("\n");
const CAP = 400000;
const L = new Int32Array(CAP), R = new Int32Array(CAP), P = new Int32Array(CAP), start = new Int32Array(CAP);
const len = new Int32Array(CAP), total = new Int32Array(CAP), turned = new Int32Array(CAP), lazy = new Int32Array(CAP);
const pri = new Float64Array(CAP);
let cnt = 0;

function make(s, c) {
  const t = ++cnt;
  pri[t] = Math.random();
  start[t] = s;
  len[t] = total[t] = c;
  return t;
}

function pull(t) {
  total[t] = total[L[t]] + total[R[t]] + len[t];
  P[L[t]] = t;
  P[R[t]] = t;
}

function push(t) {
  if (lazy[t]) {
    const a = L[t], b = R[t];
    L[t] = b;
    R[t] = a;
    turned[t] ^= 1;
    lazy[a] ^= 1;
    lazy[b] ^= 1;
    lazy[t] = 0;
  }
}

function join(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (pri[a] < pri[b]) {
    push(a);
    R[a] = join(R[a], b);
    pull(a);
    return a;
  }
  push(b);
  L[b] = join(a, L[b]);
  pull(b);
  return b;
}

function split(t, k) {
  if (!t) return [0, 0];
  push(t);
  const before = total[L[t]];
  if (k <= before) {
    const s = split(L[t], k);
    L[t] = s[1];
    pull(t);
    return [s[0], t];
  }
  if (k >= before + len[t]) {
    const s = split(R[t], k - before - len[t]);
    R[t] = s[0];
    pull(t);
    return [t, s[1]];
  }
  const o = k - before, rest = len[t] - o;
  let other;
  if (turned[t]) {
    other = make(start[t], rest);
    start[t] += rest;
  } else {
    other = make(start[t] + o, rest);
  }
  turned[other] = turned[t];
  len[t] = o;
  const tail = R[t];
  R[t] = 0;
  pull(t);
  return [t, join(other, tail)];
}

// orders is a list of arrays, for example [1, l, r] or [4, x]. Return the answers to types 3 and 4.
function chainAnswers(n, orders) {
  const nodeOf = new Map();
  let root = 0, at = 1;
  const asked = [...new Set(orders.filter((o) => o[0] === 4).map((o) => o[1]))].sort((a, b) => a - b);
  for (const x of asked) {
    if (x > at) root = join(root, make(at, x - at));
    nodeOf.set(x, make(x, 1));
    root = join(root, nodeOf.get(x));
    at = x + 1;
  }
  if (at <= n) root = join(root, make(at, n - at + 1));
  const answers = [];
  for (const o of orders) {
    if (o[0] === 1 || o[0] === 2) {
      const [a, rest] = split(root, o[1] - 1);
      const [b, c] = split(rest, o[2] - o[1] + 1);
      if (o[0] === 1) {
        lazy[b] ^= 1;
        root = join(join(a, b), c);
      } else {
        const [e, f] = split(join(a, c), o[3] - 1);
        root = join(join(e, b), f);
      }
    } else if (o[0] === 3) {
      let p = o[1], t = root;
      while (true) {
        push(t);
        const before = total[L[t]];
        if (p <= before) {
          t = L[t];
        } else if (p > before + len[t]) {
          p -= before + len[t];
          t = R[t];
        } else {
          const k = p - before - 1;
          answers.push(start[t] + (turned[t] ? len[t] - 1 - k : k));
          break;
        }
      }
    } else {
      const v = nodeOf.get(o[1]);
      const path = [v];
      while (path[path.length - 1] !== root) path.push(P[path[path.length - 1]]);
      for (let i = path.length - 1; i >= 0; i--) push(path[i]);
      let place = total[L[v]] + 1;
      for (let i = 0; i + 1 < path.length; i++) {
        const up = path[i + 1];
        if (R[up] === path[i]) place += total[L[up]] + len[up];
      }
      answers.push(place);
    }
  }
  return answers;
}

const [n, q] = lines[0].split(" ").map(Number);
const orders = [];
for (let i = 1; i <= q; i++) orders.push(lines[i].trim().split(/\s+/).map(Number));
console.log(chainAnswers(n, orders).join("\n"));
