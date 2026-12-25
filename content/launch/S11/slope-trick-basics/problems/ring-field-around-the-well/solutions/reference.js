const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// min-heap in a typed array; a left heap stores negated values
function push(heap, size, value) {
  let i = size;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p] <= value) break;
    heap[i] = heap[p];
    i = p;
  }
  heap[i] = value;
}

function replaceTop(heap, size, value) {
  let i = 0;
  while (2 * i + 1 < size) {
    let c = 2 * i + 1;
    if (c + 1 < size && heap[c + 1] < heap[c]) c++;
    if (heap[c] >= value) break;
    heap[i] = heap[c];
    i = c;
  }
  heap[i] = value;
}

function costWithFirst(a, g, t, left, right) {
  const n = a.length;
  left.fill(-t, 0, n);
  right.fill(t, 0, n);
  let sizeLeft = n;
  let sizeRight = n;
  let widen = 0;
  let base = Math.abs(t - a[0]);
  for (let i = 1; i < n; i++) {
    widen += g[i - 1];
    const x = a[i];
    const low = -left[0] - widen;
    const high = right[0] + widen;
    if (x < low) {
      base += low - x;
      replaceTop(left, sizeLeft, -(x + widen));
      push(left, sizeLeft++, -(x + widen));
      push(right, sizeRight++, low - widen);
    } else if (x > high) {
      base += x - high;
      replaceTop(right, sizeRight, x - widen);
      push(right, sizeRight++, x - widen);
      push(left, sizeLeft++, -(high + widen));
    } else {
      push(left, sizeLeft++, -(x + widen));
      push(right, sizeRight++, x - widen);
    }
  }
  const y = Math.min(Math.max(-left[0] - widen, t - g[n - 1]), t + g[n - 1]);
  for (let i = 0; i < sizeLeft; i++) base += Math.max(0, -left[i] - widen - y);
  for (let i = 0; i < sizeRight; i++) base += Math.max(0, y - right[i] - widen);
  return base;
}

// |h[i] - h[i + 1]| <= g[i], and g[n - 1] is for the last and first plot. Return the cost.
function ringCost(a, g) {
  const left = new Float64Array(3 * a.length);
  const right = new Float64Array(3 * a.length);
  let lo = Math.min(...a);
  let hi = Math.max(...a);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (costWithFirst(a, g, mid, left, right) <= costWithFirst(a, g, mid + 1, left, right)) hi = mid;
    else lo = mid + 1;
  }
  return costWithFirst(a, g, lo, left, right);
}

const n = data[0];
console.log(String(ringCost(data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1))));
