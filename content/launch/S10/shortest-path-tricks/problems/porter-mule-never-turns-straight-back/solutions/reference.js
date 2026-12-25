const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p][0] <= item[0]) break;
    heap[i] = heap[p];
    i = p;
  }
  heap[i] = item;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let c = 2 * i + 1;
      if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
      if (heap[c][0] >= last[0]) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = last;
  }
  return top;
}

// paths[i] is [u, v, w]. Return the fewest minutes, or -1.
function quickestTrip(n, temple, paths) {
  const near = Array.from({ length: n + 1 }, () => []);
  paths.forEach(([u, v, w], i) => {
    near[u].push([v, w, i]);
    near[v].push([u, w, i]);
  });
  const first = new Array(2 * n + 2).fill(null);
  const done = new Array(2 * n + 2).fill(false);
  const heap = [[0, 2 + (temple === 1 ? 1 : 0), -1]];
  while (heap.length > 0) {
    const [d, key, came] = pop(heap);
    const at = key >> 1;
    const has = key % 2 === 1;
    if (done[key]) continue;
    let steps;
    if (first[key] === null) {
      if (at === n && has) return d;
      first[key] = came;
      steps = near[at].filter((e) => e[2] !== came);
    } else {
      if (first[key] === came) continue;
      done[key] = true;
      const skipped = first[key];
      if (skipped < 0) continue;
      const [u, v, w] = paths[skipped];
      steps = [[u + v - at, w, skipped]];
    }
    for (const [to, w, i] of steps) {
      const nxt = 2 * to + (has || to === temple ? 1 : 0);
      if (!done[nxt]) push(heap, [d + w, nxt, i]);
    }
  }
  return -1;
}

const [n, m, p] = data;
const paths = [];
for (let i = 0; i < m; i++) paths.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(quickestTrip(n, p, paths));
