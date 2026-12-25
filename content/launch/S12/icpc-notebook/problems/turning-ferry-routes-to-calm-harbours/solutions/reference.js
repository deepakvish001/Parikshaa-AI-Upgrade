const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapest(graph, source, sink, need) {
  let total = 0;
  for (let unit = 0; unit < need; unit++) {
    const far = new Array(graph.length).fill(Infinity);
    const via = new Array(graph.length);
    const waiting = new Array(graph.length).fill(false);
    const queue = [source];
    far[source] = 0;
    for (let k = 0; k < queue.length; k++) {
      const x = queue[k];
      waiting[x] = false;
      for (const a of graph[x]) {
        if (a.cap && far[x] + a.cost < far[a.to]) {
          far[a.to] = far[x] + a.cost;
          via[a.to] = a;
          if (!waiting[a.to]) {
            waiting[a.to] = true;
            queue.push(a.to);
          }
        }
      }
    }
    total += far[sink];
    for (let y = sink; y !== source; ) {
      const a = via[y];
      const back = graph[y][a.twin];
      a.cap--;
      back.cap++;
      y = back.to;
    }
  }
  return total;
}

// w[0] is island 1. routes holds [u, v, c]. Return the smallest total.
function leastBill(n, w, routes) {
  const m = routes.length;
  const source = 0;
  const sink = n + 1;
  const out = new Array(n + 1).fill(0);
  const into = new Array(n + 1).fill(0);
  const graph = Array.from({ length: n + 2 }, () => []);
  const join = (u, v, cap, cost) => {
    graph[u].push({ to: v, cap, cost, twin: graph[v].length });
    graph[v].push({ to: u, cap: 0, cost: -cost, twin: graph[u].length - 1 });
  };
  for (const [u, v, c] of routes) {
    out[u]++;
    into[v]++;
    join(u, v, 1, c);
  }
  const shift = 10000000;
  let total = 0;
  for (let i = 1; i <= n; i++) {
    const before = out[i] + into[i];
    total += w[i - 1] * before * before;
    for (let t = 1; t <= out[i] + into[i]; t++) {
      const now = before - 2 * t;
      const last = now + 2;
      join(source, i, 1, w[i - 1] * (now * now - last * last) + shift);
    }
    if (into[i]) join(i, sink, into[i], 0);
  }
  return total + cheapest(graph, source, sink, m) - shift * m;
}

const [n, m] = data;
const w = data.slice(2, 2 + n);
const routes = [];
for (let j = 0; j < m; j++) routes.push(data.slice(2 + n + 3 * j, 5 + n + 3 * j));
console.log(String(leastBill(n, w, routes)));
