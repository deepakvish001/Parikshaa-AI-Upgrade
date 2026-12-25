const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function chain(xs, ys, lo, hi, side) {
  const hull = [];
  for (let k = lo; k <= hi; k++) {
    while (hull.length > 1) {
      const i = hull[hull.length - 2];
      const j = hull[hull.length - 1];
      if (((xs[j] - xs[i]) * (ys[k] - ys[i]) - (ys[j] - ys[i]) * (xs[k] - xs[i])) * side < 0) break;
      hull.pop();
    }
    hull.push(k);
  }
  return hull;
}

// Return [p, q] as BigInt values: the largest score as a fraction in lowest terms.
function clearestRun(a, v) {
  const xs = [0];
  const ys = [0];
  for (let k = 0; k < a.length; k++) {
    xs.push(xs[k] + v[k]);
    ys.push(ys[k] + a[k]);
  }
  let p = 0n;
  let q = 1n;
  let near = 0;
  const solve = (lo, hi) => {
    if (lo === hi) return;
    const mid = (lo + hi) >> 1;
    solve(lo, mid);
    solve(mid + 1, hi);
    const left = chain(xs, ys, lo, mid, -1);
    const right = chain(xs, ys, mid + 1, hi, 1);
    let i = left.length - 1;
    let j = 0;
    const end = right.length - 1;
    for (;;) {
      const y = ys[right[j]] - ys[left[i]];
      if (y > 0) {
        const x = xs[right[j]] - xs[left[i]];
        if ((y * y) / x >= near * (1 - 1e-12)) {
          const square = BigInt(y) * BigInt(y);
          if (square * q > p * BigInt(x)) {
            p = square;
            q = BigInt(x);
            near = (y * y) / x;
          }
        }
      }
      if (i === 0 && j === end) return;
      if (i === 0) {
        j++;
      } else if (j === end) {
        i--;
      } else {
        const r = right[j];
        const s = right[j + 1];
        const l = left[i];
        const m = left[i - 1];
        if ((ys[s] - ys[r]) * (xs[l] - xs[m]) >= (ys[l] - ys[m]) * (xs[s] - xs[r])) j++;
        else i--;
      }
    }
  };
  solve(0, a.length);
  let g = p;
  let h = q;
  while (h) [g, h] = [h, g % h];
  return [p / g, q / g];
}

const n = data[0];
console.log(clearestRun(data.slice(1, n + 1), data.slice(n + 1)).join(" "));
