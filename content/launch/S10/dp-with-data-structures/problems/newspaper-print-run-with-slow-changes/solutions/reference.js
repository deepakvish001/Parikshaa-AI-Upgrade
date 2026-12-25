const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a max-heap of [key, weight] pairs
function pushItem(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0 && heap[(i - 1) >> 1][0] < item[0]) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = item;
}
function popItem(heap) {
  const last = heap.pop();
  if (!heap.length) return;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let child = 2 * i + 1;
    if (child + 1 < heap.length && heap[child + 1][0] > heap[child][0]) child++;
    if (heap[child][0] <= last[0]) break;
    heap[i] = heap[child];
    i = child;
  }
  heap[i] = last;
}
// a, s, e are 0-based. Return the smallest total loss.
function smallestLoss(n, up, down, a, s, e) {
  const left = [], right = [];
  let shiftLeft = 0, shiftRight = 0, loss = 0;
  for (let i = 0; i < n; i++) {
    if (i) {
      shiftLeft -= down;
      shiftRight += up;
    }
    const x = a[i];
    let need = e[i];
    pushItem(left, [x - shiftLeft, need]);
    while (need) {
      const top = left[0];
      const point = top[0] + shiftLeft, move = Math.min(top[1], need);
      loss += move * (point - x);
      top[1] -= move;
      if (!top[1]) popItem(left);
      pushItem(right, [shiftRight - point, move]);
      need -= move;
    }
    need = s[i];
    pushItem(right, [shiftRight - x, need]);
    while (need) {
      const top = right[0];
      const point = shiftRight - top[0], move = Math.min(top[1], need);
      loss += move * (x - point);
      top[1] -= move;
      if (!top[1]) popItem(right);
      pushItem(left, [point - shiftLeft, move]);
      need -= move;
    }
  }
  return loss;
}

const n = data[0];
const a = [], s = [], e = [];
for (let i = 0; i < n; i++) {
  a.push(data[3 * i + 3]);
  s.push(data[3 * i + 4]);
  e.push(data[3 * i + 5]);
}
console.log(smallestLoss(n, data[1], data[2], a, s, e));
