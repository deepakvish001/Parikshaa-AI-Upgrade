const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, key, weight) {
  let i = heap.length;
  heap.push(null);
  while (i > 0) {
    const up = (i - 1) >> 1;
    if (heap[up][0] >= key) break;
    heap[i] = heap[up];
    i = up;
  }
  heap[i] = [key, weight];
}

function pop(heap) {
  const last = heap.pop();
  if (heap.length === 0) return;
  let i = 0;
  for (;;) {
    let child = 2 * i + 1;
    if (child >= heap.length) break;
    if (child + 1 < heap.length && heap[child + 1][0] > heap[child][0]) child++;
    if (heap[child][0] <= last[0]) break;
    heap[i] = heap[child];
    i = child;
  }
  heap[i] = last;
}

// t, p, q have n items; a[i] and b[i] are the window between lock i + 1 and lock i + 2. Return the least cost.
function leastCost(t, p, q, a, b) {
  const left = [], right = []; // max-heaps of [key, weight]: the right one keeps its keys negated
  let shiftLeft = 0, shiftRight = 0, best = 0;
  for (let i = 0; i < t.length; i++) {
    if (i) {
      shiftLeft += a[i - 1];
      shiftRight += b[i - 1];
    }
    const x = t[i];
    let need = q[i], moved = 0;
    while (need && left.length && left[0][0] + shiftLeft > x) {
      const at = left[0][0] + shiftLeft, take = Math.min(need, left[0][1]);
      if (take === left[0][1]) pop(left);
      else left[0][1] -= take;
      best += take * (at - x);
      push(right, -(at - shiftRight), take);
      need -= take;
      moved += take;
    }
    if (moved) push(left, x - shiftLeft, moved);
    if (need) push(right, -(x - shiftRight), need);
    need = p[i];
    moved = 0;
    while (need && right.length && -right[0][0] + shiftRight < x) {
      const at = -right[0][0] + shiftRight, take = Math.min(need, right[0][1]);
      if (take === right[0][1]) pop(right);
      else right[0][1] -= take;
      best += take * (x - at);
      push(left, at - shiftLeft, take);
      need -= take;
      moved += take;
    }
    if (moved) push(right, -(x - shiftRight), moved);
    if (need) push(left, x - shiftLeft, need);
  }
  return best;
}

const n = data[0];
const t = [], p = [], q = [], a = [], b = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 3 * i]);
  p.push(data[2 + 3 * i]);
  q.push(data[3 + 3 * i]);
}
for (let i = 0; i + 1 < n; i++) {
  a.push(data[1 + 3 * n + 2 * i]);
  b.push(data[2 + 3 * n + 2 * i]);
}
console.log(String(leastCost(t, p, q, a, b)));
