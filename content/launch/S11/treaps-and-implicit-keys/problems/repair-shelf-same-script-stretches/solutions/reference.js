const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MAXN = 200005;
const L = new Int32Array(MAXN), R = new Int32Array(MAXN), S = new Int32Array(MAXN);
const P = new Float64Array(MAXN), W = new Float64Array(MAXN), T = new Float64Array(MAXN), M = new Float64Array(MAXN), C = new Float64Array(MAXN);
let used = 0;
let first = 0;
let second = 0;

function node(width, script) {
  const u = ++used;
  P[u] = Math.random();
  W[u] = width;
  T[u] = width;
  M[u] = width;
  C[u] = script;
  S[u] = 1;
  return u;
}

function pull(t) {
  const a = L[t], b = R[t];
  T[t] = T[a] + T[b] + W[t];
  S[t] = S[a] + S[b] + 1;
  M[t] = Math.max(M[a], M[b], W[t]);
}

function join(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (P[a] < P[b]) {
    R[a] = join(R[a], b);
    pull(a);
    return a;
  }
  L[b] = join(a, L[b]);
  pull(b);
  return b;
}

function split(t, k) {
  if (!t) { first = 0; second = 0; return; }
  const before = T[L[t]];
  if (k <= before) {
    split(L[t], k);
    L[t] = second;
    pull(t);
    second = t;
  } else if (k >= before + W[t]) {
    split(R[t], k - before - W[t]);
    R[t] = first;
    pull(t);
    first = t;
  } else {
    const u = node(W[t] - (k - before), C[t]);
    W[t] = k - before;
    const rest = join(u, R[t]);
    R[t] = 0;
    pull(t);
    first = t;
    second = rest;
  }
}

function glue(a, b) {
  if (!a || !b) return join(a, b);
  let last = a, head = b;
  while (R[last]) last = R[last];
  while (L[head]) head = L[head];
  if (C[last] !== C[head]) return join(a, b);
  const add = W[head], total = W[last] + add;
  split(b, add);
  b = second;
  for (let t = a; t; t = R[t]) {
    T[t] += add;
    M[t] = Math.max(M[t], total);
  }
  W[last] = total;
  return join(a, b);
}

function scriptStretches(ops) {
  let root = 0;
  const answers = [];
  for (const op of ops) {
    if (op[0] === 1) {
      split(root, op[1]);
      const a = first, b = second;
      root = glue(glue(a, node(op[2], op[3])), b);
    } else {
      split(root, op[1] - 1);
      const a = first;
      split(second, op[2] - op[1] + 1);
      root = glue(a, second);
    }
    answers.push(M[root], S[root]);
  }
  return answers;
}

const q = Number(data[0]);
let pos = 1;
const arity = [0, 3, 2];
const ops = [];
for (let i = 0; i < q; i++) {
  const size = arity[Number(data[pos])] + 1;
  ops.push(data.slice(pos, pos + size).map(Number));
  pos += size;
}
const res = scriptStretches(ops);
const text = [];
for (let i = 0; i < res.length; i += 2) text.push(res[i] + " " + res[i + 1]);
console.log(text.join("\n"));
