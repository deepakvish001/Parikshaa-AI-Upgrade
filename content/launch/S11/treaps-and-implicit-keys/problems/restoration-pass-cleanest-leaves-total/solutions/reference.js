const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MAXN = 100005;
const L = new Int32Array(MAXN), R = new Int32Array(MAXN), S = new Int32Array(MAXN), V = new Int32Array(MAXN), P = new Int32Array(MAXN);
const D = new Int32Array(MAXN);
const Sm = new Float64Array(MAXN);

function pull(t) {
  const a = L[t], b = R[t];
  S[t] = S[a] + S[b] + 1;
  Sm[t] = Sm[a] + Sm[b] + V[t];
}

function hit(t, d) {
  if (!t) return;
  V[t] -= d;
  Sm[t] -= d * S[t];
  D[t] += d;
}

function push(t) {
  if (D[t]) {
    hit(L[t], D[t]);
    hit(R[t], D[t]);
    D[t] = 0;
  }
}

function cutBelow(t, x) {
  if (!t) { first = 0; second = 0; return; }
  push(t);
  if (V[t] < x) {
    cutBelow(R[t], x);
    R[t] = first;
    pull(t);
    first = t;
  } else {
    cutBelow(L[t], x);
    L[t] = second;
    pull(t);
    second = t;
  }
}

function gather(t, out) {
  if (!t) return;
  push(t);
  gather(L[t], out);
  out.push(t);
  gather(R[t], out);
}

function put(root, u) {
  L[u] = 0;
  R[u] = 0;
  pull(u);
  cutBelow(root, V[u]);
  const a = first, b = second;
  return join(join(a, u), b);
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

function restoreLeaves(a, ops) {
  const n = a.length;
  const sorted = a.slice().sort((x, y) => x - y);
  for (let i = 0; i < n; i++) V[i + 1] = sorted[i];
  let root = build(n);
  let used = n;
  const answers = [];
  for (const op of ops) {
    const kind = op[0];
    let x = op[1];
    if (kind === 1) {
      cutBelow(root, x);
      let low = first;
      cutBelow(second, 2 * x);
      const b1 = first, b2 = second;
      hit(b1, x);
      hit(b2, x);
      const moved = [];
      gather(b1, moved);
      for (const u of moved) low = put(low, u);
      root = join(low, b2);
    } else if (kind === 2) {
      used++;
      V[used] = x;
      P[used] = Math.floor(Math.random() * 1073741824);
      root = put(root, used);
    } else {
      let t = root;
      let total = 0;
      while (x) {
        push(t);
        const left = L[t];
        if (x <= S[left]) {
          t = left;
        } else {
          total += Sm[left] + V[t];
          x -= S[left] + 1;
          t = R[t];
        }
      }
      answers.push(total);
    }
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
let pos = 2;
const a = data.slice(pos, pos + n).map(Number);
pos += n;
const arity = [0, 1, 1, 1];
const ops = [];
for (let i = 0; i < q; i++) {
  const size = arity[Number(data[pos])] + 1;
  ops.push(data.slice(pos, pos + size).map(Number));
  pos += size;
}
console.log(restoreLeaves(a, ops).join("\n"));
