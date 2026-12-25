const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events: [1, i, x] or [2, l, r, h]. Return [trips, heat] for every type 2.
function breakerRuns(c, w, events) {
  const n = w.length;
  let size = 1;
  while (size < n) size *= 2;
  const end = Array.from({ length: 2 * size }, () => Array.from({ length: c }, (_, s) => s));
  const trips = Array.from({ length: 2 * size }, () => new Array(c).fill(0));
  const leaf = (v, load) => {
    for (let s = 0; s < c; s++) {
      const full = s + load >= c;
      end[v][s] = full ? 0 : s + load;
      trips[v][s] = full ? 1 : 0;
    }
  };
  const pull = (v) => {
    const a = 2 * v;
    const b = a + 1;
    for (let s = 0; s < c; s++) {
      const m = end[a][s];
      end[v][s] = end[b][m];
      trips[v][s] = trips[a][s] + trips[b][m];
    }
  };
  for (let i = 0; i < n; i++) leaf(size + i, w[i]);
  for (let v = size - 1; v > 0; v--) pull(v);
  const answers = [];
  for (const e of events) {
    if (e[0] === 1) {
      let v = size + e[1] - 1;
      leaf(v, e[2]);
      for (v >>= 1; v > 0; v >>= 1) pull(v);
      continue;
    }
    const left = [];
    const right = [];
    for (let lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) left.push(lo++);
      if (hi & 1) right.push(--hi);
    }
    let heat = e[3];
    let total = 0;
    for (const v of left.concat(right.reverse())) {
      total += trips[v][heat];
      heat = end[v][heat];
    }
    answers.push([total, heat]);
  }
  return answers;
}

const [n, q, c] = data;
const w = data.slice(3, 3 + n);
const events = [];
for (let t = 0, p = 3 + n; t < q; t++) {
  const step = data[p] === 1 ? 3 : 4;
  events.push(data.slice(p, p + step));
  p += step;
}
console.log(breakerRuns(c, w, events).map((a) => a.join(" ")).join("\n"));
