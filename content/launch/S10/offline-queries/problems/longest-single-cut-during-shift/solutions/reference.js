const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cut i runs from starts[i] to ends[i]; shift j is ls[j]..rs[j].
function worstCuts(starts, ends, ls, rs) {
  const n = starts.length;
  const byStart = [...starts.keys()].sort((a, b) => starts[a] - starts[b]);
  const byEnd = [...starts.keys()].sort((a, b) => ends[a] - ends[b]);
  const onlyStarts = byStart.map((i) => starts[i]);
  const onlyEnds = byEnd.map((i) => ends[i]);
  const reach = new Int32Array(n + 1);
  const early = new Int32Array(n + 1).fill(10000000);
  for (let i = 0; i < n; i++) reach[i + 1] = Math.max(reach[i], ends[byStart[i]]);
  for (let i = n - 1; i >= 0; i--) early[i] = Math.min(early[i + 1], starts[byEnd[i]]);
  const below = (v, x) => {
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (v[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const tree = new Int32Array(n + 1);
  const order = [...ls.keys()].sort((a, b) => ls[b] - ls[a]);
  const answer = new Array(ls.length).fill(0);
  let used = n;
  for (const j of order) {
    const l = ls[j];
    const r = rs[j];
    while (used > 0 && onlyStarts[used - 1] >= l) {
      used--;
      const c = byStart[used];
      for (let i = below(onlyEnds, ends[c]) + 1; i <= n; i += i & -i) tree[i] = Math.max(tree[i], ends[c] - starts[c]);
    }
    let best = 0;
    for (let i = below(onlyEnds, r + 1); i > 0; i -= i & -i) best = Math.max(best, tree[i]);
    const left = Math.min(reach[below(onlyStarts, l + 1)], r) - l;
    const right = r - Math.max(early[below(onlyEnds, r)], l);
    answer[j] = Math.max(best, left, right, 0);
  }
  return answer;
}

const [n, q] = data;
const starts = [];
const ends = [];
const ls = [];
const rs = [];
for (let i = 0; i < n; i++) {
  starts.push(data[2 + 2 * i]);
  ends.push(data[3 + 2 * i]);
}
for (let i = 0; i < q; i++) {
  ls.push(data[2 + 2 * n + 2 * i]);
  rs.push(data[3 + 2 * n + 2 * i]);
}
console.log(worstCuts(starts, ends, ls, rs).join("\n"));
