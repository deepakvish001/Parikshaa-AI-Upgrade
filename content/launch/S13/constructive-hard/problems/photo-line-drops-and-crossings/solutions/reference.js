const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// counts from the right: e[j] <= j, sum k, and d places with e[j] < e[j + 1]; null if impossible
function makeCounts(n, d, k) {
  const other = n - 1 - d;
  const up = d <= other;
  const few = Math.min(d, other);
  const many = Math.max(d, other);
  const low = [0];
  const high = [0];
  const add = (rises) => {
    low.push(rises ? low[low.length - 1] + 1 : 0);
    high.push(rises ? high.length : high[high.length - 1]);
  };
  for (let group = 0; group <= few; group++) {
    const steps = Math.floor(many / (few + 1)) + (group < many % (few + 1) ? 1 : 0);
    for (let i = 0; i < steps; i++) add(!up);
    if (group < few) add(up);
  }
  const total = (t) => {
    let s = 0;
    for (let j = 0; j < n; j++) s += Math.min(low[j] + t, high[j]);
    return s;
  };
  if (k < total(0) || k > total(n)) return null;
  let good = 0;
  let bad = n + 1;
  while (bad - good > 1) {
    const t = (good + bad) >> 1;
    if (total(t) <= k) good = t;
    else bad = t;
  }
  let rest = k - total(good);
  const e = low.map((a, j) => Math.min(a + good, high[j]));
  const order = e.map((_, j) => j).sort((a, b) => e[b] - e[a] || a - b);
  for (const j of order) {
    if (rest > 0 && e[j] < high[j]) {
      e[j]++;
      rest--;
    }
  }
  return e;
}

// Return the array of ranks, or null if there is no such line.
function photoLine(n, d, k) {
  const e = makeCounts(n, d, k);
  if (e === null) return null;
  const tree = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) tree[i] = i & -i;
  let top = 1;
  while (top * 2 <= n) top *= 2;
  const line = [];
  for (let j = n - 1; j >= 0; j--) {
    let rank = 0;
    let skip = e[j];
    for (let step = top; step > 0; step >>= 1) {
      if (rank + step <= n && tree[rank + step] <= skip) {
        rank += step;
        skip -= tree[rank];
      }
    }
    rank++;
    line.push(rank);
    for (let i = rank; i <= n; i += i & -i) tree[i]--;
  }
  return line;
}

const line = photoLine(data[0], data[1], data[2]);
console.log(line === null ? "-1" : line.join(" "));
