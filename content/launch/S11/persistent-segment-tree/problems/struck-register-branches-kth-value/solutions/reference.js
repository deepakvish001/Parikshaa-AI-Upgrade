const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// order o: kind t[o], edition v[o], other numbers x[o], y[o], z[o]. Return the answers of kind 3.
function registerKth(q, t, v, x, y, z) {
  const TOP = 1000000000, LOG = 15;
  const L = new Int32Array(1000005), R = new Int32Array(1000005), num = new Int32Array(1000005);
  let used = 1;
  function add(old, lo, hi, value) {
    const node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + 1;
    if (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (value <= mid) L[node] = add(L[old], lo, mid, value);
      else R[node] = add(R[old], mid + 1, hi, value);
    }
    return node;
  }
  const up = [new Array(LOG).fill(0)], depth = [0], root = [0], end = [0], answers = [];
  function ancestor(node, level) {
    const steps = depth[node] - level;
    for (let bit = 0; bit < LOG; bit++) if ((steps >> bit) & 1) node = up[node][bit];
    return node;
  }
  for (let o = 0; o < q; o++) {
    const here = end[v[o]];
    if (t[o] === 1) {
      const jump = [here];
      for (let bit = 1; bit < LOG; bit++) jump.push(up[jump[bit - 1]][bit - 1]);
      up.push(jump);
      depth.push(depth[here] + 1);
      root.push(add(root[here], 1, TOP, x[o]));
      end.push(depth.length - 1);
    } else if (t[o] === 2) {
      end.push(ancestor(here, depth[here] - x[o]));
    } else {
      let high = root[ancestor(here, y[o])];
      let low = root[ancestor(here, x[o] - 1)];
      let k = z[o], lo = 1, hi = TOP;
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        const count = num[L[high]] - num[L[low]];
        if (k <= count) {
          high = L[high];
          low = L[low];
          hi = mid;
        } else {
          k -= count;
          high = R[high];
          low = R[low];
          lo = mid + 1;
        }
      }
      answers.push(lo);
    }
  }
  return answers;
}

let at = 0;
const q = data[at++];
const t = [], v = [], x = [], y = [], z = [];
for (let o = 0; o < q; o++) {
  t.push(data[at++]);
  v.push(data[at++]);
  x.push(data[at++]);
  y.push(t[o] === 3 ? data[at++] : 0);
  z.push(t[o] === 3 ? data[at++] : 0);
}
console.log(registerKth(q, t, v, x, y, z).join("\n"));
