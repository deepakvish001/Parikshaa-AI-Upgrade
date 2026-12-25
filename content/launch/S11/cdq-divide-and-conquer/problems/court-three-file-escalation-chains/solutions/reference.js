const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// got[j] = number of i < j with v[i] < v[j] and p[i] <= p[j]
function below(v, p) {
  const n = v.length, top = 100001;
  const tree = new Int32Array(top + 1);
  let order = new Int32Array(n), merged = new Int32Array(n);
  const got = new Array(n).fill(0);
  for (let i = 0; i < n; i++) order[i] = i;
  for (let width = 1; width < n; width *= 2) {
    for (let lo = 0; lo + width < n; lo += 2 * width) {
      const mid = lo + width, hi = Math.min(lo + 2 * width, n);
      let i = lo, out = lo;
      for (let q = mid; q < hi; q++) {
        const j = order[q];
        while (i < mid && v[order[i]] < v[j]) {
          for (let k = p[order[i]]; k <= top; k += k & -k) tree[k]++;
          merged[out++] = order[i++];
        }
        let s = 0;
        for (let k = p[j]; k > 0; k &= k - 1) s += tree[k];
        got[j] += s;
        merged[out++] = j;
      }
      for (let t = lo; t < i; t++)
        for (let k = p[order[t]]; k <= top && tree[k]; k += k & -k) tree[k] = 0;
      while (i < mid) merged[out++] = order[i++];
      for (let t = lo; t < hi; t++) order[t] = merged[t];
    }
  }
  return got;
}

function countChains(v, p) {
  const n = v.length;
  const left = below(v, p);
  const fv = new Array(n), fp = new Array(n);
  for (let i = 0; i < n; i++) {
    fv[i] = 100001 - v[n - 1 - i];
    fp[i] = 100001 - p[n - 1 - i];
  }
  const right = below(fv, fp);
  let total = 0;
  for (let j = 0; j < n; j++) total += left[j] * right[n - 1 - j];
  return total;
}

const n = data[0];
const v = [], p = [];
for (let i = 0; i < n; i++) {
  v.push(data[1 + 2 * i]);
  p.push(data[2 + 2 * i]);
}
console.log(String(countChains(v, p)));
