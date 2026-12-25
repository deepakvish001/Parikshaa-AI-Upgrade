const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and reach[i] are for house i, 1..n. questions[i] = [u, v, c].
function biggestOrder(n, parent, reach, questions) {
  const values = [...new Set(reach.slice(1))].sort((a, b) => a - b);
  const rank = new Map(values.map((x, i) => [x, i]));
  const top = values.length - 1, cap = n * 18 + 2;
  const size = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1);
  const head = new Int32Array(n + 1).fill(1), depth = new Int32Array(n + 1), roots = new Int32Array(n + 1);
  const left = new Int32Array(cap), right = new Int32Array(cap), count = new Int32Array(cap);
  let used = 1;
  for (let v = n; v > 1; v--) {
    const p = parent[v];
    size[p] += size[v];
    if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
  }
  for (let v = 1; v <= n; v++) {
    const p = parent[v];
    if (v > 1) {
      head[v] = heavy[p] === v ? head[p] : v;
      depth[v] = depth[p] + 1;
    }
    const at = rank.get(reach[v]);
    let old = roots[p], lo = 0, hi = top;
    roots[v] = used;
    for (;;) {
      const node = used++;
      count[node] = count[old] + 1;
      if (lo === hi) break;
      const mid = (lo + hi) >> 1;
      if (at <= mid) {
        left[node] = used;
        right[node] = right[old];
        old = left[old];
        hi = mid;
      } else {
        left[node] = left[old];
        right[node] = used;
        old = right[old];
        lo = mid + 1;
      }
    }
  }
  return questions.map(([u, v, c]) => {
    let x = u, y = v;
    while (head[x] !== head[y]) {
      if (depth[head[x]] < depth[head[y]]) [x, y] = [y, x];
      x = parent[head[x]];
    }
    const meet = depth[x] < depth[y] ? x : y;
    let a = roots[u], b = roots[v], d = roots[meet], e = roots[parent[meet]];
    let lo = 0, hi = top, above = 0, best = 0;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const here = above + count[right[a]] + count[right[b]] - count[right[d]] - count[right[e]];
      const fit = Math.floor(values[mid + 1] / c);
      if (here <= fit) {
        best = Math.max(best, here);
        above = here;
        a = left[a]; b = left[b]; d = left[d]; e = left[e]; hi = mid;
      } else {
        best = Math.max(best, fit);
        a = right[a]; b = right[b]; d = right[d]; e = right[e]; lo = mid + 1;
      }
    }
    const here = above + count[a] + count[b] - count[d] - count[e];
    return Math.max(best, Math.min(here, Math.floor(values[lo] / c)));
  });
}

const [n, q] = data;
const reach = [0, ...data.slice(2, n + 2)];
const parent = [0, 0, ...data.slice(n + 2, 2 * n + 1)];
const questions = [];
for (let i = 0, at = 2 * n + 1; i < q; i++, at += 3) questions.push(data.slice(at, at + 3));
console.log(biggestOrder(n, parent, reach, questions).join("\n"));
