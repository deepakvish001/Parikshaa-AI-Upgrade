const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lines[i] = [a, b, d]: a had d more than b. Return the number of stretches that can be true.
function countStretches(n, lines) {
  const parent = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
  const offset = new Array(n + 1).fill(0), undo = [];
  for (let i = 0; i <= n; i++) parent[i] = i;
  let total = 0;
  const add = (i) => {
    let [a, b, d] = lines[i];
    let x = 0, y = 0;
    while (parent[a] !== a) { x += offset[a]; a = parent[a]; }
    while (parent[b] !== b) { y += offset[b]; b = parent[b]; }
    if (a === b) return x - y === d;
    let gap = d - x + y;
    if (size[a] > size[b]) {
      [a, b] = [b, a];
      gap = -gap;
    }
    parent[a] = b;
    offset[a] = gap;
    size[b] += size[a];
    undo.push(a);
    return true;
  };
  const back = (mark) => {
    while (undo.length > mark) {
      const a = undo.pop();
      size[parent[a]] -= size[a];
      parent[a] = a;
      offset[a] = 0;
    }
  };
  const solve = (lo, hi, first, last) => {
    if (lo > hi) return;
    const mid = (lo + hi) >> 1, mark = undo.length;
    for (let i = mid; i < Math.min(hi + 1, first); i++) add(i);
    let end = Math.max(first, mid);
    while (end < last && add(end)) end++;
    total += end - mid;
    back(mark);
    for (let i = mid; i < Math.min(hi + 1, first); i++) add(i);
    solve(lo, mid - 1, first, end);
    back(mark);
    for (let i = Math.max(first, hi + 1); i < end; i++) add(i);
    solve(mid + 1, hi, end, last);
    back(mark);
  };
  solve(0, lines.length - 1, 0, lines.length);
  return total;
}

const [n, m] = data;
const lines = [];
for (let i = 0; i < m; i++) lines.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(countStretches(n, lines)));
