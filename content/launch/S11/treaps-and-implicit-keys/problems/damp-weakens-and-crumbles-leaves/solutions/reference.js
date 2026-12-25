const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MAXN = 100005;
const L = new Int32Array(MAXN), R = new Int32Array(MAXN), S = new Int32Array(MAXN), V = new Int32Array(MAXN), P = new Int32Array(MAXN);
const Mn = new Int32Array(MAXN), D = new Int32Array(MAXN);
const Sm = new Float64Array(MAXN);

function pull(t) {
  const a = L[t], b = R[t];
  S[t] = S[a] + S[b] + 1;
  Mn[t] = Math.min(Mn[a], Mn[b], V[t]);
  Sm[t] = Sm[a] + Sm[b] + V[t];
}

function hit(t, d) {
  if (!t) return;
  V[t] -= d;
  Mn[t] -= d;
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

function prune(t) {
  if (!t || Mn[t] > 0) return t;
  push(t);
  L[t] = prune(L[t]);
  R[t] = prune(R[t]);
  if (V[t] <= 0) return join(L[t], R[t]);
  pull(t);
  return t;
}

function cut(root, l, r) {
  const size = S[root], low = Math.min(l - 1, size);
  split(root, low);
  const head = first;
  split(second, Math.min(r, size) - low);
  return [head, first, second];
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

function dampDamage(a, ops) {
  const n = a.length;
  for (let i = 0; i < n; i++) V[i + 1] = a[i];
  Mn[0] = 1000000000;
  let root = build(n);
  let used = n;
  const answers = [];
  for (const op of ops) {
    const kind = op[0];
    if (kind === 1) {
      let [head, mid, tail] = cut(root, op[1], op[2]);
      const before = S[mid];
      hit(mid, op[3]);
      mid = prune(mid);
      answers.push(before - S[mid]);
      root = join(join(head, mid), tail);
    } else if (kind === 2) {
      const [head, mid, tail] = cut(root, op[1], op[2]);
      const rest = join(head, tail);
      split(rest, Math.min(op[3], S[rest]));
      const x = first, y = second;
      root = join(join(x, mid), y);
    } else if (kind === 3) {
      used++;
      V[used] = Mn[used] = op[2];
      Sm[used] = op[2];
      S[used] = 1;
      P[used] = Math.floor(Math.random() * 1073741824);
      split(root, Math.min(op[1], S[root]));
      const x = first, y = second;
      root = join(join(x, used), y);
    } else {
      const [head, mid, tail] = cut(root, op[1], op[2]);
      answers.push(Sm[mid]);
      root = join(join(head, mid), tail);
    }
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
let pos = 2;
const a = data.slice(pos, pos + n).map(Number);
pos += n;
const arity = [0, 3, 3, 2, 2];
const ops = [];
for (let i = 0; i < q; i++) {
  const size = arity[Number(data[pos])] + 1;
  ops.push(data.slice(pos, pos + size).map(Number));
  pos += size;
}
console.log(dampDamage(a, ops).join("\n"));
