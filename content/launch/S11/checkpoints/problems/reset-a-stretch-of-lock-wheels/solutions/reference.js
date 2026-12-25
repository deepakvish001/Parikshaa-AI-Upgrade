const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries[i] = [l, r], 1-based. Return one answer per question.
function fewestTurns(k, a, queries) {
  const n = a.length;
  const gap = a.map((x, i) => (i ? (x - a[i - 1] + k) % k : 0));
  const values = [...new Set(gap)].sort((x, y) => x - y);
  const rank = new Map(values.map((v, i) => [v, i]));
  const size = values.length, cap = n * 19 + 1;
  const left = new Int32Array(cap), right = new Int32Array(cap), count = new Int32Array(cap);
  const total = new Float64Array(cap);
  const roots = new Int32Array(n + 1), whole = new Float64Array(n + 1);
  let used = 1;
  for (let i = 0; i < n; i++) {
    const v = gap[i], pos = rank.get(v);
    let old = roots[i], lo = 0, hi = size - 1;
    roots[i + 1] = used;
    for (;;) {
      const node = used++;
      left[node] = left[old]; right[node] = right[old];
      count[node] = count[old] + 1; total[node] = total[old] + v;
      if (lo === hi) break;
      const mid = (lo + hi) >> 1;
      if (pos <= mid) { old = left[old]; left[node] = used; hi = mid; }
      else { old = right[old]; right[node] = used; lo = mid + 1; }
    }
    whole[i + 1] = whole[i] + v;
  }
  const smallest = (u, w, c) => {
    let lo = 0, hi = size - 1, got = 0;
    while (lo < hi) {
      const here = count[left[w]] - count[left[u]];
      const mid = (lo + hi) >> 1;
      if (c <= here) { u = left[u]; w = left[w]; hi = mid; }
      else {
        c -= here;
        got += total[left[w]] - total[left[u]];
        u = right[u]; w = right[w]; lo = mid + 1;
      }
    }
    return got + c * values[lo];
  };
  return queries.map(([l, r]) => {
    let x = a[l - 1] % k, y = (k - a[r - 1]) % k;
    if (x > y) [x, y] = [y, x];
    const inner = r - l;
    const everything = whole[r] - whole[l] + x + y;
    const want = inner + 2 - Math.floor(everything / k);
    const extra = [0, x, x + y];
    let best = Infinity;
    for (let taken = 0; taken <= 2; taken++) {
      const rest = want - taken;
      if (rest < 0 || rest > inner) continue;
      best = Math.min(best, extra[taken] + (rest ? smallest(roots[l], roots[r], rest) : 0));
    }
    return best;
  });
}

const [n, q, k] = data;
const a = data.slice(3, 3 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(fewestTurns(k, a, queries).join("\n"));
