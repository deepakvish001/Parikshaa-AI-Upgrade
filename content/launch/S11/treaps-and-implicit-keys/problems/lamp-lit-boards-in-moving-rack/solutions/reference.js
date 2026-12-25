const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MAXN = 100005;
const L = new Int32Array(MAXN), R = new Int32Array(MAXN), S = new Int32Array(MAXN), V = new Int32Array(MAXN), P = new Int32Array(MAXN);
const M = new Int32Array(MAXN), From = new Int32Array(MAXN), To = new Int32Array(MAXN);
const F = new Uint8Array(MAXN);

function flip(t) {
  let k = L[t]; L[t] = R[t]; R[t] = k;
  k = From[t]; From[t] = To[t]; To[t] = k;
  F[t] ^= 1;
}

function push(t) {
  if (F[t]) {
    flip(L[t]);
    flip(R[t]);
    F[t] = 0;
  }
}

function litLeft(t, h) {
  let seen = 0;
  while (t && M[t] > h) {
    push(t);
    const a = L[t];
    if (M[a] > h) {
      seen += From[t] - From[a];
      t = a;
    } else {
      if (V[t] > h) {
        seen++;
        h = V[t];
      }
      t = R[t];
    }
  }
  return seen;
}

function litRight(t, h) {
  let seen = 0;
  while (t && M[t] > h) {
    push(t);
    const b = R[t];
    if (M[b] > h) {
      seen += To[t] - To[b];
      t = b;
    } else {
      if (V[t] > h) {
        seen++;
        h = V[t];
      }
      t = L[t];
    }
  }
  return seen;
}

function pull(t) {
  const a = L[t], b = R[t], v = V[t];
  const left = M[a], right = M[b];
  S[t] = S[a] + S[b] + 1;
  M[t] = Math.max(left, right, v);
  From[t] = From[a] + (v > left ? 1 : 0) + litLeft(b, Math.max(left, v));
  To[t] = To[b] + (v > right ? 1 : 0) + litRight(a, Math.max(right, v));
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

function litBoards(a, ops) {
  const n = a.length;
  for (let i = 0; i < n; i++) V[i + 1] = a[i];
  let root = build(n);
  const answers = [];
  for (const op of ops) {
    const kind = op[0], l = op[1], r = op[2];
    split(root, l - 1);
    const head = first;
    split(second, r - l + 1);
    const mid = first, tail = second;
    if (kind === 2) {
      split(join(head, tail), op[3]);
      const x = first, y = second;
      root = join(join(x, mid), y);
      continue;
    }
    if (kind === 1) flip(mid);
    else answers.push(From[mid]);
    root = join(join(head, mid), tail);
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
let pos = 2;
const a = data.slice(pos, pos + n).map(Number);
pos += n;
const arity = [0, 2, 3, 2];
const ops = [];
for (let i = 0; i < q; i++) {
  const size = arity[Number(data[pos])] + 1;
  ops.push(data.slice(pos, pos + size).map(Number));
  pos += size;
}
console.log(litBoards(a, ops).join("\n"));
