const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cut i runs from starts[i] to ends[i]; window j is ls[j]..rs[j].
function nestedPairs(starts, ends, ls, rs) {
  const n = starts.length;
  const sortedEnds = ends.slice().sort((a, b) => a - b);
  const countUpTo = (x) => {
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sortedEnds[mid] <= x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const seen = new Int32Array(n + 1);
  const pairs = new Float64Array(n + 1);
  const cuts = [...starts.keys()].sort((a, b) => starts[b] - starts[a]);
  const order = [...ls.keys()].sort((a, b) => ls[b] - ls[a]);
  const answer = new Array(ls.length).fill(0);
  let used = 0;
  for (const j of order) {
    while (used < n && starts[cuts[used]] >= ls[j]) {
      const pos = countUpTo(ends[cuts[used]]);
      let inner = 0;
      for (let i = pos - 1; i > 0; i -= i & -i) inner += seen[i];
      for (let i = pos; i <= n; i += i & -i) {
        seen[i] += 1;
        pairs[i] += inner;
      }
      used++;
    }
    let total = 0;
    for (let i = countUpTo(rs[j]); i > 0; i -= i & -i) total += pairs[i];
    answer[j] = total;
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
console.log(nestedPairs(starts, ends, ls, rs).join("\n"));
