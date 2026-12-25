const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds [u, v, w]. Return one value for each post, in order.
function nearestPost(n, posts, roads) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const far = new Array(n + 1).fill(Infinity);
  const owner = new Array(n + 1).fill(-1);
  const heap = [];
  posts.forEach((s, i) => {
    far[s] = 0;
    owner[s] = i;
    heap.push([0, s]);
  });
  while (heap.length) {
    const [d, u] = heap[0];
    const last = heap.pop();
    if (heap.length) {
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
    if (d !== far[u]) continue;
    for (const [v, w] of adj[u]) {
      if (d + w < far[v]) {
        far[v] = d + w;
        owner[v] = owner[u];
        const x = [far[v], v];
        let j = heap.length;
        heap.push(x);
        while (j && x[0] < heap[(j - 1) >> 1][0]) {
          heap[j] = heap[(j - 1) >> 1];
          j = (j - 1) >> 1;
        }
        heap[j] = x;
      }
    }
  }
  const best = new Array(posts.length).fill(Infinity);
  for (const [u, v, w] of roads) {
    const a = owner[u];
    const b = owner[v];
    if (a !== b && a >= 0 && b >= 0) {
      const through = far[u] + w + far[v];
      best[a] = Math.min(best[a], through);
      best[b] = Math.min(best[b], through);
    }
  }
  return best.map((x) => (x === Infinity ? -1 : x));
}

const [n, m, k] = data;
const posts = data.slice(3, 3 + k);
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + k + 3 * i, 6 + k + 3 * i));
console.log(nearestPost(n, posts, roads).join(" "));
