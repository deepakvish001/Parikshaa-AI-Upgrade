const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, x) {
  let i = heap.length;
  heap.push(x);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p] <= x) break;
    heap[i] = heap[p];
    i = p;
  }
  heap[i] = x;
}

function pop(heap) {
  const top = heap[0];
  const x = heap.pop();
  if (heap.length) {
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let c = 2 * i + 1;
      if (c + 1 < heap.length && heap[c + 1] < heap[c]) c++;
      if (heap[c] >= x) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = x;
  }
  return top;
}

function serveMinutes(a, h) {
  const n = a.length;
  const head = new Int32Array(n + 1).fill(-1);
  const tail = new Int32Array(n + 1);
  const after = new Int32Array(n).fill(-1);
  const plates = new Int32Array(n + 1);
  const answer = new Array(n).fill(0);
  const heap = [];
  let t = 0, i = 0;
  while (i < n || heap.length) {
    if (!heap.length) t = Math.max(t, a[i]);
    while (i < n && a[i] <= t) {
      const g = h[i];
      if (head[g] < 0) {
        head[g] = i;
        push(heap, plates[g] * 100000 + i);
      } else {
        after[tail[g]] = i;
      }
      tail[g] = i;
      i++;
    }
    const s = pop(heap) % 100000;
    const g = h[s];
    head[g] = after[s];
    answer[s] = t;
    plates[g]++;
    if (head[g] >= 0) push(heap, plates[g] * 100000 + head[g]);
    t++;
  }
  return answer;
}

const n = data[0];
const a = new Array(n), h = new Array(n);
for (let i = 0; i < n; i++) {
  a[i] = data[1 + 2 * i];
  h[i] = data[2 + 2 * i];
}
console.log(serveMinutes(a, h).join(" "));
