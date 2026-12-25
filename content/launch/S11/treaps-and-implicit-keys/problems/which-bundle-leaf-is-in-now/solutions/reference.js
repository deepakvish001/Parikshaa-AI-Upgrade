const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MAXN = 100005;
const L = new Int32Array(MAXN), R = new Int32Array(MAXN), S = new Int32Array(MAXN), P = new Int32Array(MAXN), U = new Int32Array(MAXN);
const F = new Uint8Array(MAXN);
const path = new Int32Array(MAXN);
let top = 0;

function pull(t) {
  const a = L[t], b = R[t];
  S[t] = S[a] + S[b] + 1;
  U[a] = t;
  U[b] = t;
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

function locate(x) {
  let len = 0;
  for (let t = x; t; t = U[t]) path[len++] = t;
  top = path[len - 1];
  while (len) push(path[--len]);
  let place = S[L[x]] + 1;
  for (let t = x; U[t]; t = U[t]) if (R[U[t]] === t) place += S[L[U[t]]] + 1;
  return place;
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

function bundlePlaces(n, ops) {
  build(n);
  const answers = [];
  for (const op of ops) {
    const kind = op[0], x = op[1];
    const place = locate(x);
    const root = top;
    if (kind === 1) {
      if (place > 1) {
        split(root, place - 1);
        U[first] = 0;
        U[second] = 0;
      }
    } else if (kind === 2) {
      locate(op[2]);
      const other = top;
      if (other !== root) {
        if (op[3]) flip(root);
        const joined = join(other, root);
        U[joined] = 0;
      }
    } else if (kind === 3) {
      answers.push(place);
    } else {
      const next = locate(op[2]);
      answers.push(top === root ? Math.abs(place - next) - 1 : -1);
    }
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
let pos = 2;
const arity = [0, 1, 3, 1, 2];
const ops = [];
for (let i = 0; i < q; i++) {
  const size = arity[Number(data[pos])] + 1;
  ops.push(data.slice(pos, pos + size).map(Number));
  pos += size;
}
console.log(bundlePlaces(n, ops).join("\n"));
