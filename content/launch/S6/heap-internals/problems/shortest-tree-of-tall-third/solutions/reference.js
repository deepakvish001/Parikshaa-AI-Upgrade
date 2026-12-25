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
  const top = heap[0], last = heap.pop();
  if (heap.length) {
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let c = 2 * i + 1;
      if (c + 1 < heap.length && heap[c + 1] < heap[c]) c++;
      if (heap[c] >= last) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = last;
  }
  return top;
}
// Return the cut-off height after every tree.
function cutOffs(h) {
  const tall = [], rest = [], answer = [];
  for (let t = 1; t <= h.length; t++) {
    let x = h[t - 1];
    if (tall.length && x > tall[0]) {
      push(tall, x);
      x = pop(tall);
    }
    push(rest, -x);
    if (tall.length < Math.floor((t + 2) / 3)) push(tall, -pop(rest));
    answer.push(tall[0]);
  }
  return answer;
}

console.log(cutOffs(data.slice(1)).join(" "));
