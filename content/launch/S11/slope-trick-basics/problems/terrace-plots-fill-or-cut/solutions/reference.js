const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function levelCost(a, up, down) {
  const heap = [];
  const push = (node) => {
    let at = heap.length;
    heap.push(node);
    while (at > 0 && heap[(at - 1) >> 1][0] > node[0]) {
      heap[at] = heap[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    heap[at] = node;
  };
  const pop = () => {
    const last = heap.pop();
    if (heap.length === 0) return;
    let p = 0;
    while (2 * p + 1 < heap.length) {
      let c = 2 * p + 1;
      if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
      if (heap[c][0] >= last[0]) break;
      heap[p] = heap[c];
      p = c;
    }
    heap[p] = last;
  };
  let total = 0;
  for (let i = 0; i < a.length; i++) {
    push([a[i], up[i] + down[i]]);
    let need = down[i];
    while (need > 0) {
      const low = heap[0];
      const take = Math.min(low[1], need);
      total += take * (a[i] - low[0]);
      need -= take;
      low[1] -= take;
      if (low[1] === 0) pop();
    }
  }
  return total;
}

const n = data[0];
console.log(levelCost(data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1), data.slice(2 * n + 1)));
