const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function before(a, b) {
  return a[0] > b[0] || (a[0] === b[0] && a[1] < b[1]);
}

function push(h, item) {
  let i = h.length;
  h.push(item);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (!before(item, h[p])) break;
    h[i] = h[p];
    i = p;
  }
  h[i] = item;
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && before(h[c + 1], h[c])) c++;
    if (!before(h[c], last)) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
  return top;
}
// Returns the tanker that serves each request, or 0.
function serveRequests(r, T, cap, asks) {
  const heap = [];
  cap.forEach((c, j) => push(heap, [c, j + 1]));
  const away = [];
  let head = 0;
  const served = [];
  for (let i = 0; i < asks.length; i++) {
    while (head < away.length && away[head][0] <= i) {
      const j = away[head++][1];
      push(heap, [cap[j - 1], j]);
    }
    if (heap.length === 0 || heap[0][0] < asks[i]) {
      served.push(0);
      continue;
    }
    const [water, j] = pop(heap);
    const left = water - asks[i];
    served.push(j);
    if (left < r) away.push([i + T + 1, j]);
    else push(heap, [left, j]);
  }
  return served;
}

const [m, n, r, T] = data;
console.log(serveRequests(r, T, data.slice(4, 4 + m), data.slice(4 + m, 4 + m + n)).join(" "));
