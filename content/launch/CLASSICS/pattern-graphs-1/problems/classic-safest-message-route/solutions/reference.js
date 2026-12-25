const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// paths is an array of [u, v, p]. Return the highest chance from s to t, from 0 to 1.
function bestChance(n, paths, s, t) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, p] of paths) {
    near[u].push([v, p / 100]);
    near[v].push([u, p / 100]);
  }
  const best = new Float64Array(n + 1);
  best[s] = 1;
  const heap = [[1, s]];
  const push = (item) => {
    let i = heap.length;
    heap.push(item);
    while (i > 0 && heap[(i - 1) >> 1][0] < item[0]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = item;
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let child = 2 * i + 1;
        if (child + 1 < heap.length && heap[child + 1][0] > heap[child][0]) child++;
        if (heap[child][0] <= last[0]) break;
        heap[i] = heap[child];
        i = child;
      }
      heap[i] = last;
    }
    return top;
  };
  while (heap.length) {
    const [chance, u] = pop();
    if (chance < best[u]) continue;
    if (u === t) return chance;
    for (const [v, q] of near[u]) {
      const c = chance * q;
      if (c > best[v]) {
        best[v] = c;
        push([c, v]);
      }
    }
  }
  return 0;
}

const [n, m, s, t] = data;
const paths = [];
for (let i = 0; i < m; i++) paths.push([data[4 + 3 * i], data[5 + 3 * i], data[6 + 3 * i]]);
console.log(bestChance(n, paths, s, t).toFixed(9));
