const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const heap = [0];
function push(v) {
  let i = heap.length;
  heap.push(v);
  while (i > 1 && heap[i >> 1] < v) {
    heap[i] = heap[i >> 1];
    i >>= 1;
  }
  heap[i] = v;
}
function pop() {
  const top = heap[1], v = heap.pop(), size = heap.length - 1;
  if (size === 0) return top;
  let i = 1;
  while (2 * i <= size) {
    let c = 2 * i;
    if (c < size && heap[c + 1] > heap[c]) c++;
    if (heap[c] <= v) break;
    heap[i] = heap[c];
    i = c;
  }
  heap[i] = v;
  return top;
}

// weight[i] and dest[i] belong to the parcel of station i, i = 1..n. Return [arrived, total weight].
function brakeVanLoad(n, cap, weight, dest) {
  const far = new Array(120001).fill(0);
  let load = 0, total = 0, arrived = 0;
  for (let i = 1; i <= n; i++) {
    load -= far[i];
    push(dest[i] * 131072 + i);
    far[dest[i]] += weight[i];
    load += weight[i];
    arrived++;
    total += weight[i];
    while (load > cap) {
      const j = pop() % 131072;
      load -= weight[j];
      far[dest[j]] -= weight[j];
      arrived--;
      total -= weight[j];
    }
  }
  return [arrived, total];
}

const n = data[0], cap = data[1];
const weight = [0], dest = [0];
for (let i = 1; i <= n; i++) {
  weight.push(data[2 * i]);
  dest.push(data[2 * i + 1]);
}
console.log(brakeVanLoad(n, cap, weight, dest).join(" "));
