const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(h, v) {
  let i = h.length;
  h.push(v);
  while (i > 0 && v[0] < h[(i - 1) >> 1][0]) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = v;
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++;
    if (h[c][0] >= last[0]) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
  return top;
}

// lanes is a list of [u, v, t, p]. Return the earliest minute on planet n, or -1.
function earliestArrival(n, lanes) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, t, p] of lanes) {
    adj[u].push([v, t, p]);
    adj[v].push([u, t, p]);
  }
  const best = new Array(n + 1).fill(-1);
  const done = new Uint8Array(n + 1);
  const heap = [[0, 1]];
  best[1] = 0;
  while (heap.length) {
    const [d, x] = pop(heap);
    if (done[x]) continue;
    done[x] = 1;
    for (const [y, t, p] of adj[x]) {
      const arrive = Math.ceil(d / p) * p + t;
      if (best[y] < 0 || arrive < best[y]) {
        best[y] = arrive;
        push(heap, [arrive, y]);
      }
    }
  }
  return best[n];
}

const lanes = [];
for (let i = 0; i < data[1]; i++) lanes.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(String(earliestArrival(data[0], lanes)));
