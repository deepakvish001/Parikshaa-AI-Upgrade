const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// questions[i] = [l, r, x], 1-based. Return the greatest length for each.
function threadLengths(n, spool, questions) {
  const values = [...new Set(spool)].sort((a, b) => a - b);
  const rank = new Map(values.map((v, i) => [v, i]));
  const top = values.length - 1, cap = n * 18 + 2;
  const left = new Int32Array(cap), right = new Int32Array(cap), roots = new Int32Array(n + 1);
  const total = new Float64Array(cap);
  let used = 1;
  for (let i = 0; i < n; i++) {
    const at = rank.get(spool[i]);
    let old = roots[i], lo = 0, hi = top;
    roots[i + 1] = used;
    for (;;) {
      const node = used++;
      total[node] = total[old] + spool[i];
      if (lo === hi) break;
      const mid = (lo + hi) >> 1;
      if (at <= mid) {
        left[node] = used;
        right[node] = right[old];
        old = left[old];
        hi = mid;
      } else {
        left[node] = left[old];
        right[node] = used;
        old = right[old];
        lo = mid + 1;
      }
    }
  }
  return questions.map(([l, r, x]) => {
    let length = x;
    for (;;) {
      let from = 0, to = values.length;
      while (from < to) {
        const mid = (from + to) >> 1;
        if (values[mid] <= length) from = mid + 1;
        else to = mid;
      }
      const last = from - 1;
      let a = roots[l - 1], b = roots[r], small = 0;
      if (last >= top) {
        small = total[b] - total[a];
      } else if (last >= 0) {
        let lo = 0, hi = top;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (last <= mid) {
            a = left[a]; b = left[b]; hi = mid;
          } else {
            small += total[left[b]] - total[left[a]];
            a = right[a]; b = right[b]; lo = mid + 1;
          }
        }
        small += total[b] - total[a];
      }
      if (x + small === length) return length;
      length = x + small;
    }
  });
}

const [n, q] = data;
const spool = data.slice(2, n + 2);
const questions = [];
for (let i = 0; i < q; i++) questions.push(data.slice(n + 2 + 3 * i, n + 5 + 3 * i));
console.log(threadLengths(n, spool, questions).join("\n"));
