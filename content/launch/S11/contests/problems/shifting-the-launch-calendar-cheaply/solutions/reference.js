const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a min-heap of [key, weight]; the left side stores negated positions
function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const up = (i - 1) >> 1;
    if (heap[up][0] <= item[0]) break;
    heap[i] = heap[up];
    i = up;
  }
  heap[i] = item;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length) {
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let c = 2 * i + 1;
      if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
      if (heap[c][0] >= last[0]) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = last;
  }
  return top;
}
// Five arrays of length n (l[0] and r[0] are not used). Return the smallest cost.
function cheapestCalendar(a, p, q, l, r) {
  const left = [];
  const right = [];
  let shiftLeft = 0;
  let shiftRight = 0;
  let best = 0;
  for (let i = 0; i < a.length; i++) {
    if (i) {
      shiftLeft += l[i];
      shiftRight += r[i];
    }
    const day = a[i];
    let rest = q[i];
    if (rest) push(right, [day - shiftRight, rest]);
    while (rest) {
      const [key, weight] = pop(right);
      const at = key + shiftRight;
      const take = Math.min(rest, weight);
      best += take * (day - at);
      push(left, [-(at - shiftLeft), take]);
      if (weight > take) push(right, [key, weight - take]);
      rest -= take;
    }
    rest = p[i];
    if (rest) push(left, [-(day - shiftLeft), rest]);
    while (rest) {
      const [key, weight] = pop(left);
      const at = -key + shiftLeft;
      const take = Math.min(rest, weight);
      best += take * (at - day);
      push(right, [at - shiftRight, take]);
      if (weight > take) push(left, [key, weight - take]);
      rest -= take;
    }
  }
  return best;
}

const n = data[0];
const columns = [[], [], [], [], []];
for (let i = 0; i < n; i++) for (let k = 0; k < 5; k++) columns[k].push(data[1 + 5 * i + k]);
console.log(String(cheapestCalendar(...columns)));
