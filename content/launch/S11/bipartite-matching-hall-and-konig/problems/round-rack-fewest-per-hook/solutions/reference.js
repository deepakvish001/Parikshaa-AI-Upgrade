const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// arcs[i] = [l, r], going forward from l to r. Return the smallest c.
function fewestPerHook(n, arcs) {
  const jobs = [];
  for (const [l, r] of arcs) {
    const end = r >= l ? r : r + n;
    jobs.push([l, end], [l + n, end + n]);
  }
  jobs.sort((x, y) => x[0] - y[0]);
  const enough = (c) => {
    const heap = [];
    const put = (v) => {
      let i = heap.length;
      heap.push(v);
      while (i > 0 && heap[(i - 1) >> 1] > v) {
        heap[i] = heap[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      heap[i] = v;
    };
    const dropTop = () => {
      const v = heap.pop();
      const m = heap.length;
      if (!m) return;
      let i = 0;
      while (2 * i + 1 < m) {
        let j = 2 * i + 1;
        if (j + 1 < m && heap[j + 1] < heap[j]) j++;
        if (heap[j] >= v) break;
        heap[i] = heap[j];
        i = j;
      }
      heap[i] = v;
    };
    let i = 0;
    let hook = 0;
    while (i < jobs.length || heap.length) {
      if (!heap.length) hook = jobs[i][0];
      while (i < jobs.length && jobs[i][0] <= hook) put(jobs[i++][1]);
      for (let s = 0; s < c && heap.length; s++) {
        if (heap[0] < hook) return false;
        dropTop();
      }
      hook++;
    }
    return true;
  };
  let low = Math.ceil(arcs.length / n);
  let high = arcs.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (enough(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

const [n, k] = data;
const arcs = [];
for (let i = 0; i < k; i++) arcs.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(fewestPerHook(n, arcs));
