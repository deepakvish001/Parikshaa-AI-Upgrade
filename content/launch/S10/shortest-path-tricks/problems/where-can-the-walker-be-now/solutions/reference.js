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

function distancesFrom(start, near) {
  const dist = new Array(near.length).fill(Infinity);
  dist[start] = 0;
  const heap = [[0, start]];
  while (heap.length > 0) {
    const [d, x] = pop(heap);
    if (d > dist[x]) continue;
    for (const [y, w] of near[x]) {
      if (d + w < dist[y]) {
        dist[y] = d + w;
        push(heap, [dist[y], y]);
      }
    }
  }
  return dist;
}

// how many values of the sorted array are below x (or at most x)
function below(a, x, orEqual) {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x || (orEqual && a[mid] === x)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// tracks[i] is [u, v, w]. Return one count for every value of asked.
function placesAfter(n, tracks, asked) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of tracks) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const first = distancesFrom(1, near);
  const last = distancesFrom(n, near);
  const total = first[n];
  if (total === Infinity) return asked.map(() => 0);
  const starts = [];
  const ends = [];
  const at = [];
  for (const [u, v, w] of tracks) {
    for (const [a, b] of [[u, v], [v, u]]) {
      if (first[a] + w + last[b] === total) {
        starts.push(first[a]);
        ends.push(first[a] + w);
      }
    }
  }
  for (let v = 1; v <= n; v++) if (first[v] + last[v] === total) at.push(first[v]);
  for (const list of [starts, ends, at]) list.sort((p, q) => p - q);
  return asked.map((x) => below(starts, x, false) - below(ends, x, true) + below(at, x, true) - below(at, x, false));
}

const [n, m, q] = data;
const tracks = [];
for (let i = 0; i < m; i++) tracks.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(placesAfter(n, tracks, data.slice(3 + 3 * m, 3 + 3 * m + q)).join(" "));
