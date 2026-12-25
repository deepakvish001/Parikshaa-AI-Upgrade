const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MAXN = 100005;
const L = new Int32Array(MAXN), R = new Int32Array(MAXN), S = new Int32Array(MAXN), V = new Int32Array(MAXN), P = new Int32Array(MAXN), M = new Int32Array(MAXN);
const F = new Uint8Array(MAXN);

function pull(t) {
  const a = L[t], b = R[t];
  S[t] = S[a] + S[b] + 1;
  M[t] = Math.max(M[a], M[b], V[t]);
}

function flip(t) {
  const keep = L[t];
  L[t] = R[t];
  R[t] = keep;
  F[t] ^= 1;
}

function push(t) {
  if (F[t]) {
    flip(L[t]);
    flip(R[t]);
    F[t] = 0;
  }
}

function thinner(t, h) {
  let skipped = 0;
  while (t) {
    push(t);
    if (M[L[t]] >= h) {
      t = L[t];
    } else if (V[t] >= h) {
      return skipped + S[L[t]];
    } else {
      skipped += S[L[t]] + 1;
      t = R[t];
    }
  }
  return skipped;
}

let first = 0;
let second = 0;

function split(t, k) {
  if (!t) { first = 0; second = 0; return; }
  push(t);
  const s = S[L[t]];
  if (k <= s) {
    split(L[t], k);
    L[t] = second;
    pull(t);
    second = t;
  } else {
    split(R[t], k - s - 1);
    R[t] = first;
    pull(t);
    first = t;
  }
}

function join(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (P[a] < P[b]) {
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

function build(n) {
  const st = [];
  for (let i = 1; i <= n; i++) {
    P[i] = Math.floor(Math.random() * 1073741824);
    let last = 0;
    while (st.length && P[st[st.length - 1]] > P[i]) {
      last = st.pop();
      pull(last);
    }
    L[i] = last;
    if (st.length) R[st[st.length - 1]] = i;
    st.push(i);
  }
  for (let j = st.length - 1; j >= 0; j--) pull(st[j]);
  return st.length ? st[0] : 0;
}

function slideLeaves(a, ops) {
  const n = a.length;
  for (let i = 0; i < n; i++) V[i + 1] = a[i];
  let root = build(n);
  let used = n;
  const answers = [];
  for (const op of ops) {
    const kind = op[0], x = op[1];
    if (kind === 1) {
      split(root, x - 1);
      const head = first;
      split(second, 1);
      const mid = first, tail = second;
      const k = thinner(tail, V[mid]);
      split(tail, k);
      const passed = first, far = second;
      root = join(join(head, passed), join(mid, far));
      answers.push(x + k);
    } else if (kind === 2) {
      split(root, x - 1);
      const head = first;
      split(second, op[2] - x + 1);
      const mid = first, tail = second;
      flip(mid);
      root = join(join(head, mid), tail);
    } else if (kind === 3) {
      used++;
      V[used] = M[used] = op[2];
      S[used] = 1;
      P[used] = Math.floor(Math.random() * 1073741824);
      split(root, x);
      const head = first, tail = second;
      root = join(join(head, used), tail);
    } else {
      split(root, x - 1);
      const head = first;
      split(second, 1);
      const mid = first, tail = second;
      answers.push(V[mid]);
      root = join(head, join(mid, tail));
    }
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
let pos = 2;
const a = data.slice(pos, pos + n).map(Number);
pos += n;
const arity = [0, 1, 2, 2, 1];
const ops = [];
for (let i = 0; i < q; i++) {
  const size = arity[Number(data[pos])] + 1;
  ops.push(data.slice(pos, pos + size).map(Number));
  pos += size;
}
console.log(slideLeaves(a, ops).join("\n"));
