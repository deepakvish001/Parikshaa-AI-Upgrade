const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MAXN = 6000000;
const L = new Int32Array(MAXN), R = new Int32Array(MAXN);
const S = new Float64Array(MAXN), Sm = new Float64Array(MAXN);
const V = new Int8Array(MAXN);
let used = 0;
let first = 0;
let second = 0;

function node(left, right, value) {
  const u = ++used;
  L[u] = left;
  R[u] = right;
  V[u] = value;
  S[u] = S[left] + S[right] + 1;
  Sm[u] = Sm[left] + Sm[right] + value;
  return u;
}

function split(t, k) {
  if (k <= 0) { first = 0; second = t; return; }
  if (k >= S[t]) { first = t; second = 0; return; }
  if (k <= S[L[t]]) {
    split(L[t], k);
    second = node(second, R[t], V[t]);
  } else {
    split(R[t], k - S[L[t]] - 1);
    first = node(L[t], first, V[t]);
  }
}

function join(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (Math.random() * (S[a] + S[b]) < S[a]) return node(L[a], join(R[a], b), V[a]);
  return node(join(a, L[b]), R[b], V[b]);
}

function build(values, low, high) {
  if (low >= high) return 0;
  const mid = (low + high) >> 1;
  const left = build(values, low, mid);
  const right = build(values, mid + 1, high);
  return node(left, right, values[mid]);
}

function total(t, l, r) {
  if (!t || r < 1 || l > S[t]) return 0;
  if (l <= 1 && r >= S[t]) return Sm[t];
  const here = S[L[t]] + 1;
  const own = l <= here && here <= r ? V[t] : 0;
  return total(L[t], l, r) + own + total(R[t], l - here, r - here);
}

function wrappedScroll(a, cap, ops) {
  let root = build(a, 0, a.length);
  const answers = [];
  for (const op of ops) {
    const l = op[1], r = op[2];
    if (op[0] === 1) {
      split(root, op[3]);
      const before = first, after = second;
      split(root, r);
      split(first, l - 1);
      const piece = second;
      root = join(join(before, piece), after);
      if (S[root] > cap) {
        split(root, S[root] - cap);
        root = second;
      }
    } else {
      answers.push(total(root, l, r));
    }
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
const cap = Number(data[2]);
let pos = 3;
const a = data.slice(pos, pos + n).map(Number);
pos += n;
const arity = [0, 3, 2];
const ops = [];
for (let i = 0; i < q; i++) {
  const size = arity[Number(data[pos])] + 1;
  ops.push(data.slice(pos, pos + size).map(Number));
  pos += size;
}
console.log(wrappedScroll(a, cap, ops).join("\n"));
