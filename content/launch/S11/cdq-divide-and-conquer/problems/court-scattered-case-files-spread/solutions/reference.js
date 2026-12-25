const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Offline part: events are [x, y, w, ask]; ask is -1 for a gap between neighbouring files of a case.
function answerAll(events, n, asked) {
  const answers = new Array(asked).fill(0);
  const tree = new Int32Array(n + 1);
  // ids: the events lo..hi-1, ordered by left end (larger first, gaps before questions).
  const solve = (lo, hi, ids) => {
    if (hi - lo < 2) return;
    const mid = (lo + hi) >> 1;
    const left = new Int32Array(mid - lo);
    const right = new Int32Array(hi - mid);
    let a = 0;
    let b = 0;
    for (const i of ids) {
      const e = events[i];
      if (i < mid) {
        left[a++] = i;
        if (e[3] < 0) for (let x = e[1]; x <= n; x += x & -x) tree[x] += e[2];
      } else {
        right[b++] = i;
        if (e[3] >= 0) {
          let total = 0;
          for (let r = e[1]; r > 0; r &= r - 1) total += tree[r];
          answers[e[3]] += total;
        }
      }
    }
    for (const i of left) if (events[i][3] < 0) for (let x = events[i][1]; x <= n; x += x & -x) tree[x] = 0;
    solve(lo, mid, left);
    solve(mid, hi, right);
  };
  const rank = (e) => 2 * (n - e[0]) + (e[3] < 0 ? 0 : 1);
  const count = new Int32Array(2 * n + 3);
  for (const e of events) count[rank(e) + 1]++;
  for (let i = 1; i < count.length; i++) count[i] += count[i - 1];
  const order = new Int32Array(events.length);
  events.forEach((e, i) => (order[count[rank(e)]++] = i));
  solve(0, events.length, order);
  return answers;
}
// cases[i] is the case number at place i + 1; entries are [1, p, c] or [2, l, r].
function spreadTotals(cases, entries) {
  const n = cases.length;
  const now = [0, ...cases];
  const places = new Map();
  const groupOf = (c) => {
    let group = places.get(c);
    if (!group) places.set(c, (group = []));
    return group;
  };
  const where = (group, x) => {
    let lo = 0;
    let hi = group.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (group[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const events = [];
  const gap = (u, v, sign) => events.push([u, v, sign * (v - u), -1]);
  for (let p = 1; p <= n; p++) {
    const group = groupOf(now[p]);
    if (group.length) gap(group[group.length - 1], p, 1);
    group.push(p);
  }
  let asked = 0;
  for (const [kind, x, y] of entries) {
    if (kind === 2) {
      events.push([x, y, 0, asked++]);
      continue;
    }
    if (now[x] === y) continue;
    let group = groupOf(now[x]);
    let i = where(group, x);
    let u = i > 0 ? group[i - 1] : 0;
    let v = i + 1 < group.length ? group[i + 1] : 0;
    if (u) gap(u, x, -1);
    if (v) gap(x, v, -1);
    if (u && v) gap(u, v, 1);
    group.splice(i, 1);
    group = groupOf(y);
    i = where(group, x);
    u = i > 0 ? group[i - 1] : 0;
    v = i < group.length ? group[i] : 0;
    if (u && v) gap(u, v, -1);
    if (u) gap(u, x, 1);
    if (v) gap(x, v, 1);
    group.splice(i, 0, x);
    now[x] = y;
  }
  return answerAll(events, n, asked);
}

const n = data[0];
const q = data[1];
const entries = [];
for (let i = 0; i < q; i++) entries.push(data.slice(n + 2 + 3 * i, n + 5 + 3 * i));
console.log(spreadTotals(data.slice(2, n + 2), entries).join("\n"));
