const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// chutes[i] lists priorities from front to back. Return [lastMinute, chuteNumbers].
function loadingOrder(chutes, c) {
  const taken = new Array(chutes.length).fill(0);
  const heap = [];
  const better = (a, b) => {
    const x = chutes[a][taken[a]];
    const y = chutes[b][taken[b]];
    return x !== y ? x > y : a < b;
  };
  const push = (v) => {
    let i = heap.length;
    heap.push(v);
    while (i > 0 && better(v, heap[(i - 1) >> 1])) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = v;
  };
  const pop = () => {
    const top = heap[0];
    const v = heap.pop();
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let child = 2 * i + 1;
      if (child + 1 < heap.length && better(heap[child + 1], heap[child])) child++;
      if (!better(heap[child], v)) break;
      heap[i] = heap[child];
      i = child;
    }
    if (heap.length) heap[i] = v;
    return top;
  };
  chutes.forEach((line, i) => line.length && push(i));
  const resting = [];
  let first = 0;
  let minute = 0;
  const order = [];
  while (heap.length || first < resting.length) {
    minute++;
    if (!heap.length && resting[first][0] > minute) minute = resting[first][0];
    while (first < resting.length && resting[first][0] <= minute) push(resting[first++][1]);
    const i = pop();
    order.push(i + 1);
    taken[i]++;
    if (taken[i] < chutes[i].length) resting.push([minute + c + 1, i]);
  }
  return [minute, order];
}

const [q, c] = data;
let pos = 2;
const chutes = [];
for (let i = 0; i < q; i++) {
  const s = data[pos++];
  chutes.push(data.slice(pos, pos + s));
  pos += s;
}
const [minute, order] = loadingOrder(chutes, c);
console.log(minute);
console.log(order.join(" "));
