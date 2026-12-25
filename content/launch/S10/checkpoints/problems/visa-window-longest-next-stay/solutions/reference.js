const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Past visit i covers days first[i]..last[i]. Return one answer for every day in starts.
function longestStays(first, last, w, l, starts) {
  const n = first.length;
  const pre = [0];
  for (let i = 0; i < n; i++) pre.push(pre[i] + last[i] - first[i] + 1);
  const total = pre[n];
  return starts.map((s) => {
    let lo = 0, hi = l;
    while (lo < hi) {
      const mid = lo + Math.floor((hi - lo + 1) / 2);
      const edge = s - w + mid;
      let left = 0, right = n;
      while (left < right) {
        const m = (left + right) >> 1;
        if (first[m] < edge) left = m + 1;
        else right = m;
      }
      const i = left;
      const before = i > 0 ? pre[i - 1] + Math.min(last[i - 1], edge - 1) - first[i - 1] + 1 : 0;
      if (total - before + mid <= l) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  });
}

const [n, q, w, l] = data;
const first = [], last = [];
for (let i = 0; i < n; i++) {
  first.push(data[4 + 2 * i]);
  last.push(data[5 + 2 * i]);
}
console.log(longestStays(first, last, w, l, data.slice(4 + 2 * n)).join(" "));
