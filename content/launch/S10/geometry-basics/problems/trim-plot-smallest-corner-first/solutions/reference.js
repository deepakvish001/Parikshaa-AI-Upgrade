const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const smaller = (a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);

function push(heap, e) {
  let i = heap.length;
  heap.push(e);
  while (i > 0 && smaller(e, heap[(i - 1) >> 1])) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = e;
}

function pop(heap) {
  const top = heap[0], e = heap.pop();
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let child = 2 * i + 1;
    if (child + 1 < heap.length && smaller(heap[child + 1], heap[child])) child++;
    if (!smaller(heap[child], e)) break;
    heap[i] = heap[child];
    i = child;
  }
  if (heap.length) heap[i] = e;
  return top;
}

function common(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return Math.abs(a);
}

// Stone i + 1 is at (x[i], y[i]). Return [last stone removed, saplings].
function trimPlot(k, x, y) {
  const n = x.length;
  const before = [], after = [], area = [], gone = new Uint8Array(n), heap = [];
  for (let i = 0; i < n; i++) {
    before.push((i + n - 1) % n);
    after.push((i + 1) % n);
  }
  const ear = (i) => {
    const a = before[i], c = after[i];
    return Math.abs((x[i] - x[a]) * (y[c] - y[a]) - (y[i] - y[a]) * (x[c] - x[a]));
  };
  for (let i = 0; i < n; i++) {
    area.push(ear(i));
    push(heap, [area[i], i]);
  }
  let last = 0;
  for (let done = 0; done < k;) {
    const [size, i] = pop(heap);
    if (gone[i] || size !== area[i]) continue;
    gone[i] = 1;
    last = i + 1;
    done++;
    const a = before[i], c = after[i];
    after[a] = c;
    before[c] = a;
    for (const j of [a, c]) {
      area[j] = ear(j);
      push(heap, [area[j], j]);
    }
  }
  const rest = [];
  for (let i = 0; i < n; i++) if (!gone[i]) rest.push(i);
  const x0 = x[rest[0]], y0 = y[rest[0]];
  let twice = 0, edge = 0;
  for (const i of rest) {
    const j = after[i];
    twice += (x[i] - x0) * (y[j] - y0) - (y[i] - y0) * (x[j] - x0);
    edge += common(x[j] - x[i], y[j] - y[i]);
  }
  return [last, (Math.abs(twice) - edge) / 2 + 1];
}

const x = [], y = [];
for (let i = 0; i < data[0]; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
console.log(trimPlot(data[1], x, y).join(" "));
