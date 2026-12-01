const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

const q = Number(data[0]);
const amount = new Array(q + 1).fill(0);
const state = new Uint8Array(q + 1); // 0 active, 1 served, 2 cancelled
// A heap of order ids: the larger amount first, then the smaller id.
const first = (x, y) => (amount[x] !== amount[y] ? amount[x] > amount[y] : x < y);
const heap = [];
let placed = 0, active = 0;

function push(x) {
  heap.push(x);
  let i = heap.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (!first(heap[i], heap[p])) break;
    [heap[i], heap[p]] = [heap[p], heap[i]];
    i = p;
  }
}

function pop() {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
    heap[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1, r = l + 1;
      let best = i;
      if (l < heap.length && first(heap[l], heap[best])) best = l;
      if (r < heap.length && first(heap[r], heap[best])) best = r;
      if (best === i) break;
      [heap[i], heap[best]] = [heap[best], heap[i]];
      i = best;
    }
  }
  return top;
}

function addOrder(x) {
  const oid = ++placed;
  amount[oid] = x;
  push(oid);
  active++;
}

function cancelOrder(oid) {
  if (state[oid] === 0) {
    state[oid] = 2; // lazy deletion: only mark it
    active--;
  }
}

// Returns the id of the served order, or -1 if no order is active.
function serveNext() {
  while (heap.length > 0 && state[heap[0]] !== 0) pop(); // throw away dead entries
  if (heap.length === 0) return -1;
  const oid = pop();
  state[oid] = 1;
  active--;
  return oid;
}

function activeCount() {
  return active;
}

let pos = 1;
const out = [];
for (let t = 0; t < q; t++) {
  const op = data[pos++];
  if (op === "a") addOrder(Number(data[pos++]));
  else if (op === "c") cancelOrder(Number(data[pos++]));
  else if (op === "s") {
    const oid = serveNext();
    out.push(oid < 0 ? "EMPTY" : String(oid));
  } else out.push(String(activeCount()));
}
process.stdout.write(out.join("\n") + "\n");
