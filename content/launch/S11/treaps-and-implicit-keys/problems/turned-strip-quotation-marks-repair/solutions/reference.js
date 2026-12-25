const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MAXN = 100005;
const L = new Int32Array(MAXN), R = new Int32Array(MAXN), S = new Int32Array(MAXN), V = new Int32Array(MAXN), P = new Int32Array(MAXN);
const Sum = new Int32Array(MAXN), Lo = new Int32Array(MAXN), Hi = new Int32Array(MAXN), Lo2 = new Int32Array(MAXN), Hi2 = new Int32Array(MAXN);
const Fr = new Uint8Array(MAXN), Fi = new Uint8Array(MAXN);

function pull(t) {
  const a = L[t], b = R[t], v = V[t];
  S[t] = S[a] + S[b] + 1;
  Sum[t] = Sum[a] + v + Sum[b];
  const x = Sum[a] + v, y = Sum[b] + v;
  Lo[t] = Math.min(Lo[a], x + Lo[b]);
  Hi[t] = Math.max(Hi[a], x + Hi[b]);
  Lo2[t] = Math.min(Lo2[b], y + Lo2[a]);
  Hi2[t] = Math.max(Hi2[b], y + Hi2[a]);
}

function applyTo(t, rev, inv) {
  if (!t) return;
  let k;
  if (rev) {
    k = L[t]; L[t] = R[t]; R[t] = k;
    k = Lo[t]; Lo[t] = Lo2[t]; Lo2[t] = k;
    k = Hi[t]; Hi[t] = Hi2[t]; Hi2[t] = k;
    Fr[t] ^= 1;
  }
  if (inv) {
    V[t] = -V[t];
    Sum[t] = -Sum[t];
    k = Lo[t]; Lo[t] = -Hi[t]; Hi[t] = -k;
    k = Lo2[t]; Lo2[t] = -Hi2[t]; Hi2[t] = -k;
    Fi[t] ^= 1;
  }
}

function push(t) {
  if (Fr[t] || Fi[t]) {
    applyTo(L[t], Fr[t], Fi[t]);
    applyTo(R[t], Fr[t], Fi[t]);
    Fr[t] = 0;
    Fi[t] = 0;
  }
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

function pairingRepairs(a, ops) {
  const n = a.length;
  for (let i = 0; i < n; i++) V[i + 1] = a[i] === "(" ? 1 : -1;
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
    if (kind === 1) applyTo(mid, 1, 1);
    else if (kind === 3) applyTo(mid, 0, 1);
    else if (S[mid] % 2) answers.push(-1);
    else {
      const closing = -Lo[mid], opening = Sum[mid] + closing;
      answers.push(Math.floor((closing + 1) / 2) + Math.floor((opening + 1) / 2));
    }
    root = join(join(head, mid), tail);
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
let pos = 2;
const a = data[pos++];
const arity = [0, 2, 3, 2, 2];
const ops = [];
for (let i = 0; i < q; i++) {
  const size = arity[Number(data[pos])] + 1;
  ops.push(data.slice(pos, pos + size).map(Number));
  pos += size;
}
console.log(pairingRepairs(a, ops).join("\n"));
