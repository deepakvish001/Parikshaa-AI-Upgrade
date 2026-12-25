const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// offers holds [u, v, w] with laboratories counted from 1. Return the largest profit.
function bestSwaps(h, offers) {
  const n = h.length, nodes = 2 * n + 2;
  const source = 2 * n, sink = 2 * n + 1; // j receives at node j and sends at node n + j
  const graph = Array.from({ length: nodes }, () => []);
  const to = [], cap = [], price = [];
  const add = (a, b, c, p) => {
    graph[a].push(to.length);
    to.push(b);
    cap.push(c);
    price.push(p);
    graph[b].push(to.length);
    to.push(a);
    cap.push(0);
    price.push(-p);
  };
  const zeros = () => new Array(n).fill(0);
  const sent = zeros(), received = zeros(), extra = zeros(), missing = zeros();
  let profit = 0, left = 0;
  for (const [a, b, w] of offers) {
    const u = a - 1, v = b - 1;
    sent[u]++;
    received[v]++;
    if (w > 0) {
      // accepted: the edge can only be undone, for w
      profit += w;
      extra[v]++;
      missing[u]++;
      left++;
      add(v, n + u, 1, w);
    } else {
      add(n + u, v, 1, -w);
    }
  }
  for (let j = 0; j < n; j++) {
    for (let x = 1; x <= Math.min(sent[j], received[j]); x++) add(j, n + j, 1, h[j] * (2 * x - 1));
    if (extra[j]) add(source, j, extra[j], 0);
    if (missing[j]) add(n + j, sink, missing[j], 0);
  }
  const height = new Array(nodes).fill(0);
  while (left > 0) {
    const dist = new Array(nodes).fill(Infinity);
    const came = new Array(nodes).fill(-1);
    const done = new Array(nodes).fill(false);
    dist[source] = 0;
    for (;;) {
      let a = -1;
      for (let b = 0; b < nodes; b++) {
        if (!done[b] && dist[b] < Infinity && (a < 0 || dist[b] < dist[a])) a = b;
      }
      if (a < 0) break;
      done[a] = true;
      for (const e of graph[a]) {
        if (!cap[e]) continue;
        const b = to[e];
        const nd = dist[a] + price[e] + height[a] - height[b];
        if (nd < dist[b]) {
          dist[b] = nd;
          came[b] = e;
        }
      }
    }
    for (let a = 0; a < nodes; a++) if (dist[a] < Infinity) height[a] += dist[a];
    for (let a = sink; a !== source; a = to[came[a] ^ 1]) {
      cap[came[a]]--;
      cap[came[a] ^ 1]++;
    }
    left--;
    profit -= height[sink];
  }
  return profit;
}

const [n, m] = data;
const h = data.slice(2, 2 + n);
const offers = [];
for (let i = 0; i < m; i++) offers.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(bestSwaps(h, offers));
