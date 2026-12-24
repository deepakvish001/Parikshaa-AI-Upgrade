const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// entries holds [sign, x]. Return the screen after each entry.
function topBooks(entries) {
  const out = new Map();
  const heap = [];
  const above = (a, b) => a[0] > b[0] || (a[0] === b[0] && a[1] < b[1]);
  const push = (item) => {
    let at = heap.length;
    heap.push(item);
    while (at > 0 && above(item, heap[(at - 1) >> 1])) {
      heap[at] = heap[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    heap[at] = item;
  };
  const pop = () => {
    const last = heap.pop();
    if (!heap.length) return;
    let at = 0;
    while (2 * at + 1 < heap.length) {
      let child = 2 * at + 1;
      if (child + 1 < heap.length && above(heap[child + 1], heap[child])) child++;
      if (!above(heap[child], last)) break;
      heap[at] = heap[child];
      at = child;
    }
    heap[at] = last;
  };
  const screen = [];
  for (const [sign, x] of entries) {
    const now = (out.get(x) || 0) + (sign === "+" ? 1 : -1);
    out.set(x, now);
    push([now, x]);
    while (heap.length && (heap[0][0] !== out.get(heap[0][1]) || heap[0][0] === 0)) pop();
    screen.push(heap.length ? heap[0][1] : 0);
  }
  return screen;
}

const q = Number(data[0]);
const entries = [];
for (let i = 0; i < q; i++) entries.push([data[1 + 2 * i], Number(data[2 + 2 * i])]);
console.log(topBooks(entries).join(" "));
