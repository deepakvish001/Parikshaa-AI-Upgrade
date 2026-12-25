const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds [u, v, g]. Return the k counts.
function openPairs(n, k, roads) {
  const byParty = Array.from({ length: k + 1 }, () => []);
  for (const [u, v, g] of roads) byParty[g].push(u, v);
  const parent = Int32Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Int32Array(n + 1).fill(1);
  const merged = [];
  const answer = new Array(k + 1).fill(0);
  let pairs = 0;
  const root = (x) => {
    while (parent[x] !== x) x = parent[x];
    return x;
  };
  const add = (first, last) => {
    for (let g = first; g <= last; g++) {
      const list = byParty[g];
      for (let i = 0; i < list.length; i += 2) {
        let u = root(list[i]), v = root(list[i + 1]);
        if (u === v) continue;
        if (size[u] < size[v]) [u, v] = [v, u];
        pairs += size[u] * size[v];
        parent[v] = u;
        size[u] += size[v];
        merged.push(v);
      }
    }
  };
  const undo = (mark) => {
    while (merged.length > mark) {
      const v = merged.pop();
      const u = parent[v];
      size[u] -= size[v];
      pairs -= size[u] * size[v];
      parent[v] = v;
    }
  };
  const solve = (lo, hi) => {
    if (lo === hi) {
      answer[lo] = pairs;
      return;
    }
    const mid = (lo + hi) >> 1;
    const mark = merged.length;
    add(mid + 1, hi);
    solve(lo, mid);
    undo(mark);
    add(lo, mid);
    solve(mid + 1, hi);
    undo(mark);
  };
  solve(1, k);
  return answer.slice(1);
}

const [n, m, k] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(openPairs(n, k, roads).join("\n"));
