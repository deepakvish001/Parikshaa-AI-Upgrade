const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lanes: list of [x, y, w, p, c]. Return the earliest arrival at n or -1.
function fastestWalk(n, lanes) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [x, y, w, p, c] of lanes) {
    near[x].push([y, w, p, c]);
    near[y].push([x, w, p, c]);
  }
  const heap = [];
  const push = (item) => {
    let i = heap.push(item) - 1;
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (heap[up][0] <= item[0]) break;
      heap[i] = heap[up];
      i = up;
    }
    heap[i] = item;
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let j = 2 * i + 1;
        if (j + 1 < heap.length && heap[j + 1][0] < heap[j][0]) j++;
        if (heap[j][0] >= last[0]) break;
        heap[i] = heap[j];
        i = j;
      }
      heap[i] = last;
    }
    return top;
  };
  const best = new Array(n + 1).fill(-1);
  best[1] = 0;
  push([0, 1]);
  while (heap.length) {
    const [t, at] = pop();
    if (at === n) return t;
    if (t > best[at]) continue;
    for (const [to, w, p, c] of near[at]) {
      const r = t % (p + c);
      const arrive = (r < p ? t : t + p + c - r) + w;
      if (best[to] < 0 || arrive < best[to]) {
        best[to] = arrive;
        push([arrive, to]);
      }
    }
  }
  return -1;
}

const [n, m] = data;
const lanes = [];
for (let i = 0; i < m; i++) lanes.push(data.slice(2 + 5 * i, 7 + 5 * i));
console.log(fastestWalk(n, lanes));
