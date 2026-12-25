const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function ahead(u, a, b) {
  return u[a] !== u[b] ? u[a] > u[b] : a < b;
}

function push(heap, u, x) {
  let at = heap.length;
  heap.push(x);
  while (at > 0 && ahead(u, x, heap[(at - 1) >> 1])) {
    heap[at] = heap[(at - 1) >> 1];
    at = (at - 1) >> 1;
  }
  heap[at] = x;
}

function pop(heap, u) {
  const top = heap[0];
  const x = heap.pop();
  let at = 0;
  if (!heap.length) return top;
  while (2 * at + 1 < heap.length) {
    let c = 2 * at + 1;
    if (c + 1 < heap.length && ahead(u, heap[c + 1], heap[c])) c++;
    if (!ahead(u, heap[c], x)) break;
    heap[at] = heap[c];
    at = c;
  }
  heap[at] = x;
  return top;
}

function waitingCost(n, parent, u) {
  const children = Array.from({ length: n + 1 }, () => []);
  for (let i = 2; i <= n; i++) children[parent[i]].push(i);
  const heap = [1];
  let today = 0;
  let total = 0;
  while (heap.length) {
    today++;
    const picked = [];
    while (heap.length && picked.length < 2) {
      const station = pop(heap, u);
      picked.push(station);
      total += u[station] * today;
    }
    for (const station of picked) for (const c of children[station]) push(heap, u, c);
  }
  return total;
}

const n = data[0];
const u = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(waitingCost(n, parent, u));
