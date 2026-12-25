const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// races[j] = [l, r], 1-based and inclusive. Return the number that sits out each race.
function sitOut(D, lengths, races) {
  const n = lengths.length;
  const values = [...new Set(lengths)].sort((a, b) => a - b);
  const firstAtLeast = (value) => {
    let lo = 0, hi = values.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (values[mid] < value) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let size = 1;
  while (size < values.length) size *= 2;
  const nearest = (forward) => {
    const tree = new Int32Array(2 * size).fill(-1), out = new Int32Array(n);
    for (let step = 0; step < n; step++) {
      const i = forward ? step : n - 1 - step;
      let best = -1;
      for (let lo = size + firstAtLeast(lengths[i] - D), hi = size + firstAtLeast(lengths[i] + D + 1); lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) best = Math.max(best, tree[lo++]);
        if (hi & 1) best = Math.max(best, tree[--hi]);
      }
      out[i] = best;
      for (let node = size + firstAtLeast(lengths[i]); node; node >>= 1) tree[node] = step;
    }
    return out;
  };
  const left = nearest(true);
  const right = nearest(false).map((s) => (s < 0 ? n : n - 1 - s));
  const enters = Array.from({ length: n }, () => []), asked = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) if (left[i] + 1 < n) enters[left[i] + 1].push(i);
  races.forEach(([l], j) => asked[l - 1].push(j));
  const own = new Int32Array(n + 1), partner = new Int32Array(n + 1);
  const add = (tree, at, x) => {
    for (at++; at <= n; at += at & -at) tree[at] += x;
  };
  const change = (i, x) => {
    add(own, i, x);
    if (right[i] < n) add(partner, right[i], x);
  };
  const answers = new Array(races.length).fill(0);
  for (let l = 0; l < n; l++) {
    for (const i of enters[l]) change(i, 1);
    if (l && left[l - 1] < l - 1) change(l - 1, -1);
    for (const j of asked[l]) {
      let total = 0;
      for (let at = races[j][1]; at; at &= at - 1) total += own[at] - partner[at];
      answers[j] = total;
    }
  }
  return answers;
}

const [n, q, D] = data;
const lengths = data.slice(3, 3 + n);
const races = [];
for (let j = 0; j < q; j++) races.push([data[3 + n + 2 * j], data[4 + n + 2 * j]]);
console.log(sitOut(D, lengths, races).join("\n"));
