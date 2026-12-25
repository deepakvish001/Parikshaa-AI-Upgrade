const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges holds the cables [u, v] in log order, 1-based. Return the number of good runs.
function countRuns(n, edges) {
  const m = edges.length;
  const up = new Int32Array(n + 1).map((_, i) => i);
  const side = new Int32Array(n + 1), sz = new Int32Array(n + 1).fill(1);
  const moved = new Int32Array(2 * m + 5), into = new Int32Array(2 * m + 5);
  let top = 0, parts = n, odd = 0;
  const add = (i) => {
    let u = edges[i][0], v = edges[i][1], p = 0;
    while (up[u] !== u) {
      p ^= side[u];
      u = up[u];
    }
    while (up[v] !== v) {
      p ^= side[v];
      v = up[v];
    }
    if (u === v) {
      if (!p) {
        odd++;
        moved[top++] = 0;
      }
      return;
    }
    if (sz[u] < sz[v]) [u, v] = [v, u];
    up[v] = u;
    side[v] = p ^ 1;
    sz[u] += sz[v];
    parts--;
    moved[top] = v;
    into[top++] = u;
  };
  const undo = (mark) => {
    while (top > mark) {
      const v = moved[--top];
      if (v) {
        up[v] = v;
        side[v] = 0;
        sz[into[top]] -= sz[v];
        parts++;
      } else {
        odd--;
      }
    }
  };
  const solve = (found, wantOdd, a, b, lo, hi) => {
    if (a > b) return;
    const mid = (a + b) >> 1, start = top, upto = Math.min(b + 1, lo);
    for (let i = mid; i < upto; i++) add(i);
    let end = Math.max(lo, mid);
    while (end < m) {
      add(end);
      if (wantOdd ? odd > 0 : parts === 1) break;
      end++;
    }
    found[mid] = end;
    undo(start);
    for (let i = mid; i < upto; i++) add(i);
    solve(found, wantOdd, a, mid - 1, lo, end);
    undo(start);
    for (let i = Math.max(lo, b + 1); i < end; i++) add(i);
    solve(found, wantOdd, mid + 1, b, end, hi);
    undo(start);
  };
  const joined = new Int32Array(m), broken = new Int32Array(m);
  solve(joined, false, 0, m - 1, 0, m);
  solve(broken, true, 0, m - 1, 0, m);
  let good = 0;
  for (let l = 0; l < m; l++) good += Math.max(0, broken[l] - joined[l]);
  return good;
}

const n = data[0], m = data[1];
const edges = [];
for (let i = 0; i < m; i++) edges.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(countRuns(n, edges));
