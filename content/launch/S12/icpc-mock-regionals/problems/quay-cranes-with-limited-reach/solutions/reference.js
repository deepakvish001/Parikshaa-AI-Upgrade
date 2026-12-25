const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// bays: [x, q]. cranes: [l, r, s]. Return the minutes, or -1.
function fastestUnload(bays, cranes) {
  bays.sort((a, b) => a[0] - b[0]);
  cranes.sort((a, b) => a[0] - b[0]);
  const feasible = (t) => {
    const heap = [];
    const push = (item) => {
      let i = heap.push(item) - 1;
      while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
        heap[i] = heap[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      heap[i] = item;
    };
    const pop = () => {
      const last = heap.pop();
      if (!heap.length) return;
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let c = 2 * i + 1;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[c][0] >= last[0]) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = last;
    };
    let j = 0;
    for (const [x, q] of bays) {
      while (j < cranes.length && cranes[j][0] <= x) {
        if (t >= cranes[j][2]) push([cranes[j][1], Math.floor(t / cranes[j][2])]);
        j++;
      }
      let need = q;
      while (need > 0) {
        if (!heap.length) return false;
        const top = heap[0];
        if (top[0] < x) {
          pop();
          continue;
        }
        const take = Math.min(top[1], need);
        need -= take;
        top[1] -= take;
        if (!top[1]) pop();
      }
    }
    return true;
  };
  let total = 0;
  let slowest = 0;
  for (const b of bays) total += b[1];
  for (const c of cranes) slowest = Math.max(slowest, c[2]);
  let low = 1;
  let high = total * slowest;
  if (!feasible(high)) return -1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (feasible(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = data[0];
const m = data[1];
const bays = [];
for (let i = 0; i < n; i++) bays.push([data[2 + 2 * i], data[3 + 2 * i]]);
const cranes = [];
for (let i = 2 + 2 * n; i < 2 + 2 * n + 3 * m; i += 3) cranes.push([data[i], data[i + 1], data[i + 2]]);
console.log(String(fastestUnload(bays, cranes)));
