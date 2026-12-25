const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// order i (0-based) is (t[i], v[i], p[i]). Return the answers of the orders with t = 1.
function freeBoxes(n, q, t, v, p) {
  const L = new Int32Array(2000005), R = new Int32Array(2000005), full = new Int32Array(2000005);
  let used = 1;
  function put(old, lo, hi, pos, value) {
    const node = used++;
    L[node] = L[old];
    R[node] = R[old];
    if (lo === hi) {
      full[node] = value;
      return node;
    }
    const mid = Math.floor((lo + hi) / 2);
    if (pos <= mid) L[node] = put(L[old], lo, mid, pos, value);
    else R[node] = put(R[old], mid + 1, hi, pos, value);
    full[node] = full[L[node]] + full[R[node]];
    return node;
  }
  function firstEmpty(node, start) {
    let lo = 1, hi = n, spare = -1, slo = 0, shi = 0;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (start <= mid) {
        if (full[R[node]] < hi - mid) [spare, slo, shi] = [R[node], mid + 1, hi];
        node = L[node];
        hi = mid;
      } else {
        node = R[node];
        lo = mid + 1;
      }
    }
    if (full[node] === 0) return lo;
    if (spare < 0) return -1;
    [node, lo, hi] = [spare, slo, shi];
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (full[L[node]] < mid - lo + 1) {
        node = L[node];
        hi = mid;
      } else {
        node = R[node];
        lo = mid + 1;
      }
    }
    return lo;
  }
  const root = [0], answers = [];
  for (let i = 0; i < q; i++) {
    const base = root[v[i]];
    let box = p[i], value = 0;
    if (t[i] === 1) {
      box = firstEmpty(base, p[i]);
      value = 1;
      answers.push(box);
    }
    root.push(box > 0 ? put(base, 1, n, box, value) : base);
  }
  return answers;
}

const [n, q] = data;
const t = [], v = [], p = [];
for (let i = 0; i < q; i++) t.push(data[2 + 3 * i]), v.push(data[3 + 3 * i]), p.push(data[4 + 3 * i]);
console.log(freeBoxes(n, q, t, v, p).join("\n"));
