const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [x, score]: the smallest integer x with the smallest score.
function bestDispatch(n, k, p, w, c) {
  const t = new Float64Array(n);
  const score = (x) => {
    for (let i = 0; i < n; i++) t[i] = w[i] * Math.abs(x - p[i]) + c[i];
    t.sort();
    let sum = 0;
    for (let i = n - k; i < n; i++) sum += t[i];
    return sum;
  };
  let lo = p[0];
  let hi = p[0];
  for (const v of p) {
    lo = Math.min(lo, v);
    hi = Math.max(hi, v);
  }
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (score(mid) <= score(mid + 1)) hi = mid;
    else lo = mid + 1;
  }
  return [lo, score(lo)];
}

const [n, k] = data;
const p = [];
const w = [];
const c = [];
for (let i = 0; i < n; i++) {
  p.push(data[2 + 3 * i]);
  w.push(data[3 + 3 * i]);
  c.push(data[4 + 3 * i]);
}
console.log(bestDispatch(n, k, p, w, c).join(" "));
