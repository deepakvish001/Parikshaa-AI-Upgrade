const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function makeHeap() {
  const a = [];
  return {
    get size() { return a.length; },
    push(d, v) {
      let i = a.length;
      a.push(null);
      while (i > 0 && a[(i - 1) >> 1][0] > d) {
        a[i] = a[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      a[i] = [d, v];
    },
    pop() {
      const top = a[0];
      const last = a.pop();
      let i = 0;
      while (2 * i + 1 < a.length) {
        let c = 2 * i + 1;
        if (c + 1 < a.length && a[c + 1][0] < a[c][0]) c++;
        if (a[c][0] >= last[0]) break;
        a[i] = a[c];
        i = c;
      }
      if (a.length > 0) a[i] = last;
      return top;
    },
  };
}

// Each highway is [u, v, t, f, p]. Return the earliest minute at city n, or -1.
function earliestArrival(n, highways) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, t, f, p] of highways) graph[u].push([v, t, f, p]);
  const best = new Array(n + 1).fill(-1);
  const heap = makeHeap();
  best[1] = 0;
  heap.push(0, 1);
  while (heap.size > 0) {
    const [now, u] = heap.pop();
    if (now > best[u]) continue;
    for (const [v, t, f, p] of graph[u]) {
      const leave = now <= f ? f : f + Math.ceil((now - f) / p) * p;
      const arrive = leave + t;
      if (best[v] < 0 || arrive < best[v]) {
        best[v] = arrive;
        heap.push(arrive, v);
      }
    }
  }
  return best[n];
}

const [n, m] = data;
const highways = [];
for (let i = 0; i < m; i++) highways.push(data.slice(2 + 5 * i, 7 + 5 * i));
console.log(earliestArrival(n, highways));
