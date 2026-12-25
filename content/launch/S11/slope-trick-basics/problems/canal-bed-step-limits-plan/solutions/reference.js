const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// min-heap in a plain array
function push(heap, value) {
  let i = heap.length;
  heap.push(value);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p] <= value) break;
    heap[i] = heap[p];
    i = p;
  }
  heap[i] = value;
}

function replaceTop(heap, value) {
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && heap[c + 1] < heap[c]) c++;
    if (heap[c] >= value) break;
    heap[i] = heap[c];
    i = c;
  }
  heap[i] = value;
}

// lo[i] <= h[i + 1] - h[i] <= hi[i] (0-indexed). Return [work, heights].
function bedPlan(a, lo, hi) {
  const n = a.length;
  const left = [];
  const right = [];
  let shiftLeft = 0;
  let shiftRight = 0;
  let work = 0;
  const best = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    if (i < n - 1) {
      shiftLeft -= hi[i];
      shiftRight -= lo[i];
    }
    const x = a[i];
    if (left.length && x < shiftLeft - left[0]) {
      const top = shiftLeft - left[0];
      work += top - x;
      replaceTop(left, shiftLeft - x);
      push(left, shiftLeft - x);
      push(right, top - shiftRight);
    } else if (right.length && x > right[0] + shiftRight) {
      const top = right[0] + shiftRight;
      work += x - top;
      replaceTop(right, x - shiftRight);
      push(right, x - shiftRight);
      push(left, shiftLeft - top);
    } else {
      push(left, shiftLeft - x);
      push(right, x - shiftRight);
    }
    best[i] = shiftLeft - left[0];
  }
  const h = [best[0]];
  for (let i = 1; i < n; i++) h.push(Math.min(Math.max(best[i], h[i - 1] + lo[i - 1]), h[i - 1] + hi[i - 1]));
  return [work, h];
}

const n = data[0];
const [work, h] = bedPlan(data.slice(1, n + 1), data.slice(n + 1, 2 * n), data.slice(2 * n, 3 * n - 1));
console.log(work);
console.log(h.join(" "));
