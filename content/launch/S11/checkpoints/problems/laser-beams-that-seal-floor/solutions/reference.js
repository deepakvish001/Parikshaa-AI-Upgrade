const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function sealedPatches(n, x1, y1, x2, y2) {
  const heights = [...new Set(y1.filter((y, i) => y === y2[i]))].sort((a, b) => a - b);
  const size = heights.length;
  const count = new Int32Array(4 * size + 4);
  const group = new Int32Array(4 * size + 4).fill(-1);
  const root = new Int32Array(n).map((_, i) => i);
  let merged = 0;
  let meetings = 0;
  const lead = (a) => {
    while (root[a] !== a) a = root[a] = root[root[a]];
    return a;
  };
  const push = (node) => {
    if (group[node] < 0) return;
    for (let child = 2 * node; child <= 2 * node + 1; child++) if (count[child]) group[child] = group[node];
  };
  const pull = (node) => {
    const a = 2 * node;
    const b = a + 1;
    count[node] = count[a] + count[b];
    if (!count[a]) group[node] = group[b];
    else if (!count[b]) group[node] = group[a];
    else if (group[a] >= 0 && group[b] >= 0 && lead(group[a]) === lead(group[b])) group[node] = group[a];
    else group[node] = -1;
  };
  const change = (node, lo, hi, at, beam) => {
    if (lo === hi) {
      count[node] = beam < 0 ? 0 : 1;
      group[node] = beam;
      return;
    }
    push(node);
    const mid = (lo + hi) >> 1;
    if (at <= mid) change(2 * node, lo, mid, at, beam);
    else change(2 * node + 1, mid + 1, hi, at, beam);
    pull(node);
  };
  const take = (node, lo, hi, left, right, beam) => {
    if (right < lo || hi < left || !count[node]) return;
    if (left <= lo && hi <= right && group[node] >= 0) {
      meetings += count[node];
      const a = lead(group[node]);
      const b = lead(beam);
      if (a !== b) {
        root[a] = b;
        merged++;
      }
      return;
    }
    push(node);
    const mid = (lo + hi) >> 1;
    take(2 * node, lo, mid, left, right, beam);
    take(2 * node + 1, mid + 1, hi, left, right, beam);
    pull(node);
  };
  const lower = (key) => {
    let lo = 0;
    let hi = size;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (heights[mid] < key) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const events = [];
  for (let i = 0; i < n; i++) {
    if (y1[i] === y2[i]) events.push([x1[i], 0, i], [x2[i], 2, i]);
    else events.push([x1[i], 1, i]);
  }
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  for (const [, kind, i] of events) {
    if (kind === 1) {
      const left = lower(y1[i]);
      const right = lower(y2[i] + 1) - 1;
      if (left <= right) take(1, 0, size - 1, left, right, i);
    } else {
      change(1, 0, size - 1, lower(y1[i]), kind === 0 ? i : -1);
    }
  }
  return meetings - merged;
}

const n = data[0];
const pick = (k) => Array.from({ length: n }, (_, i) => data[1 + 4 * i + k]);
console.log(sealedPatches(n, pick(0), pick(1), pick(2), pick(3)));
