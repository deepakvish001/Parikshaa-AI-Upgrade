const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the earliest arrival second at junction n, or -1.
function earliestArrival(n, u, v, len, g, r) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) {
    near[u[i]].push([v[i], i]);
    near[v[i]].push([u[i], i]);
  }
  const best = new Array(n + 1).fill(-1);
  const heap = [];
  const push = (time, x) => {
    let i = heap.length;
    heap.push(null);
    while (i > 0 && heap[(i - 1) >> 1][0] > time) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = [time, x];
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let s = 2 * i + 1;
        if (s + 1 < heap.length && heap[s + 1][0] < heap[s][0]) s++;
        if (heap[s][0] >= last[0]) break;
        heap[i] = heap[s];
        i = s;
      }
      heap[i] = last;
    }
    return top;
  };
  best[1] = 0;
  push(0, 1);
  while (heap.length) {
    const [time, x] = pop();
    if (time > best[x]) continue;
    if (x === n) return time;
    for (const [y, i] of near[x]) {
      const cycle = g[i] + r[i];
      const wait = time % cycle;
      const start = wait < g[i] ? time : time + cycle - wait;
      if (best[y] < 0 || start + len[i] < best[y]) {
        best[y] = start + len[i];
        push(best[y], y);
      }
    }
  }
  return -1;
}

const column = (k) => Array.from({ length: data[1] }, (_, i) => data[2 + 5 * i + k]);
console.log(String(earliestArrival(data[0], column(0), column(1), column(2), column(3), column(4))));
