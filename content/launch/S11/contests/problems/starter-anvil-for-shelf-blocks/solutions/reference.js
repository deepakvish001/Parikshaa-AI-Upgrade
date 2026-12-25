const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// plans holds [l, r]. Return one answer per plan.
function lightestAnvils(w, plans) {
  const values = [...new Set(w)].sort((x, y) => x - y);
  const size = values.length;
  const cap = w.length * 18 + 5;
  const left = new Int32Array(cap);
  const right = new Int32Array(cap);
  const cnt = new Int32Array(cap);
  const tot = new Float64Array(cap);
  const roots = new Int32Array(w.length + 1);
  const upper = (x) => {
    let lo = 0;
    let hi = size;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (values[m] <= x) lo = m + 1;
      else hi = m;
    }
    return lo;
  };
  let used = 1;
  for (let i = 0; i < w.length; i++) {
    const at = upper(w[i]) - 1;
    let old = roots[i];
    let lo = 0;
    let hi = size - 1;
    roots[i + 1] = used;
    for (;;) {
      const self = used++;
      left[self] = left[old];
      right[self] = right[old];
      cnt[self] = cnt[old] + 1;
      tot[self] = tot[old] + w[i];
      if (lo === hi) break;
      const mid = (lo + hi) >> 1;
      if (at <= mid) {
        old = left[self];
        left[self] = used;
        hi = mid;
      } else {
        old = right[self];
        right[self] = used;
        lo = mid + 1;
      }
    }
  }
  return plans.map(([l, r]) => {
    const ra = roots[l - 1];
    const rb = roots[r];
    const total = tot[rb] - tot[ra];
    let start = 0;
    let power = 0;
    for (;;) {
      const k = upper(power);
      let got = 0;
      let c = 0;
      let a = ra;
      let b = rb;
      let lo = 0;
      let hi = size - 1;
      while (k > 0) {
        if (k >= hi + 1) {
          got += tot[b] - tot[a];
          c += cnt[b] - cnt[a];
          break;
        }
        const mid = (lo + hi) >> 1;
        if (k <= mid + 1) {
          a = left[a];
          b = left[b];
          hi = mid;
        } else {
          got += tot[left[b]] - tot[left[a]];
          c += cnt[left[b]] - cnt[left[a]];
          a = right[a];
          b = right[b];
          lo = mid + 1;
        }
      }
      if (start + got > power) {
        power = start + got;
        continue;
      }
      if (got === total) return start;
      let need = c + 1;
      a = ra;
      b = rb;
      lo = 0;
      hi = size - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        const here = cnt[left[b]] - cnt[left[a]];
        if (need <= here) {
          a = left[a];
          b = left[b];
          hi = mid;
        } else {
          need -= here;
          a = right[a];
          b = right[b];
          lo = mid + 1;
        }
      }
      start += values[lo] - power;
      power = values[lo];
    }
  });
}

const n = data[0];
const q = data[1];
const w = data.slice(2, 2 + n);
const plans = [];
for (let i = 0; i < q; i++) plans.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(lightestAnvils(w, plans).join("\n"));
