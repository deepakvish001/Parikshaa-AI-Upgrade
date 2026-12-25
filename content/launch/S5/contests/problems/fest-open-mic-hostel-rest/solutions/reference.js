const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, value) {
  let i = heap.length;
  heap.push(value);
  while (i > 0 && heap[(i - 1) >> 1] > value) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = value;
}
function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && heap[c + 1] < heap[c]) c++;
    if (heap[c] >= last) break;
    heap[i] = heap[c];
    i = c;
  }
  heap[i] = last;
  return top;
}

// t and h have n entries, in sheet order. Return the starting minute of each act.
function stageTimes(n, k, t, h) {
  const start = new Array(n).fill(0);
  const line = new Map();
  const resting = new Set();
  const cooling = [];
  const ready = [];
  let front = 0;
  let minute = 0;
  let signed = 0;
  let done = 0;
  while (done < n) {
    while (signed < n && t[signed] <= minute) {
      const hostel = h[signed];
      if (!line.has(hostel)) line.set(hostel, { acts: [], at: 0 });
      const q = line.get(hostel);
      q.acts.push(signed);
      if (q.acts.length - q.at === 1 && !resting.has(hostel)) push(ready, signed);
      signed++;
    }
    while (front < cooling.length && cooling[front][0] <= minute) {
      const hostel = cooling[front++][1];
      resting.delete(hostel);
      const q = line.get(hostel);
      if (q.at < q.acts.length) push(ready, q.acts[q.at]);
    }
    if (ready.length === 0) {
      let jump = Infinity;
      if (signed < n) jump = t[signed];
      if (front < cooling.length) jump = Math.min(jump, cooling[front][0]);
      minute = jump;
      continue;
    }
    const act = pop(ready);
    const hostel = h[act];
    line.get(hostel).at++;
    start[act] = minute;
    resting.add(hostel);
    cooling.push([minute + k + 1, hostel]);
    minute++;
    done++;
  }
  return start;
}

const n = data[0];
const t = [];
const h = [];
for (let i = 0; i < n; i++) {
  t.push(data[2 + 2 * i]);
  h.push(data[3 + 2 * i]);
}
console.log(stageTimes(n, data[1], t, h).join(" "));
