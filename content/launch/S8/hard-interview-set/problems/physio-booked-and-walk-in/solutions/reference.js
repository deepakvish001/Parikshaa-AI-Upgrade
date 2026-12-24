const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// each patient is [t, d, b]
function mostWalkIns(patients) {
  patients.sort((x, y) => x[1] - y[1]);
  const heap = [];
  let used = 0;
  for (const [t, d, b] of patients) {
    used += t;
    if (b === 0) {
      let at = heap.length;
      heap.push(t);
      while (at > 0 && heap[(at - 1) >> 1] < t) {
        heap[at] = heap[(at - 1) >> 1];
        at = (at - 1) >> 1;
      }
      heap[at] = t;
    }
    while (used > d && heap.length > 0) {
      used -= heap[0];
      const last = heap.pop();
      const size = heap.length;
      if (size === 0) break;
      let at = 0;
      while (2 * at + 1 < size) {
        let c = 2 * at + 1;
        if (c + 1 < size && heap[c + 1] > heap[c]) c++;
        if (heap[c] <= last) break;
        heap[at] = heap[c];
        at = c;
      }
      heap[at] = last;
    }
    if (used > d) return -1;
  }
  return heap.length;
}

const patients = [];
for (let i = 0; i < data[0]; i++) patients.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(mostWalkIns(patients));
