const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// routes is a list of [u, v, c, w]. Return the times for islands 2..n.
function quickest(n, routes) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, c, w] of routes) {
    near[u].push([v, c, w]);
    near[v].push([u, c, w]);
  }
  const best = new Array(n + 1).fill(-1);
  const first = new Array(n + 1).fill(-1);
  const used = new Array(n + 1).fill(0);
  const heap = [];
  const push = (item) => {
    let i = heap.push(item) - 1;
    while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = item;
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let child = 2 * i + 1;
        if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
        if (heap[child][0] >= last[0]) break;
        heap[i] = heap[child];
        i = child;
      }
      heap[i] = last;
    }
    return top;
  };
  push([0, 1, 0]);
  while (heap.length) {
    const [time, x, company] = pop();
    if (used[x] === 2 || first[x] === company) continue;
    if (used[x] === 0) {
      first[x] = company;
      best[x] = time;
    }
    used[x] += x > 1 ? 1 : 2;
    for (const [y, c, w] of near[x]) {
      if (c !== company && used[y] < 2 && first[y] !== c) push([time + w, y, c]);
    }
  }
  return best.slice(2);
}

const n = data[0], m = data[1];
const routes = [];
for (let j = 0; j < m; j++) routes.push(data.slice(2 + 4 * j, 6 + 4 * j));
console.log(quickest(n, routes).join(" "));
