const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function before(a, b) {
  return a[0] > b[0] || (a[0] === b[0] && a[1] < b[1]);
}

function pushEntry(heap, e) {
  let i = heap.length;
  heap.push(e);
  while (i > 0 && before(e, heap[(i - 1) >> 1])) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = e;
}

function popEntry(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top[1];
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && before(heap[c + 1], heap[c])) c++;
    if (!before(heap[c], last)) break;
    heap[i] = heap[c];
    i = c;
  }
  heap[i] = last;
  return top[1];
}

// line i is t[i], u[i], g[i]; u[i] == 0 is a visit. Return the answers of the visits.
function attend(q, t, u, g) {
  const growing = [];
  const still = [];
  const out = [];
  let total = 0;
  for (let i = 0; i < q; i++) {
    if (u[i]) {
      total++;
      if (g[i]) pushEntry(growing, [u[i] - t[i], total]);
      else pushEntry(still, [u[i], total]);
      continue;
    }
    let useGrowing = growing.length > 0;
    if (useGrowing && still.length > 0) {
      useGrowing = before([growing[0][0] + t[i], growing[0][1]], still[0]);
    }
    if (useGrowing) out.push(popEntry(growing));
    else if (still.length > 0) out.push(popEntry(still));
    else out.push(-1);
  }
  return out;
}

const q = data[0];
const t = new Array(q), u = new Array(q), g = new Array(q);
for (let i = 0; i < q; i++) {
  t[i] = data[1 + 3 * i];
  u[i] = data[2 + 3 * i];
  g[i] = data[3 + 3 * i];
}
console.log(attend(q, t, u, g).join(" "));
