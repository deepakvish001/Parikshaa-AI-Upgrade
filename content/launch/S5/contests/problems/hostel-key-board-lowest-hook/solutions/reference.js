const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the hook of every return in order, followed by the number of keys on a wrong hook.
function keyBoard(n, q, kind, room) {
  const where = new Int32Array(n + 1);
  for (let x = 1; x <= n; x++) where[x] = x;
  const heap = [];
  const push = (v) => {
    let at = heap.length;
    heap.push(v);
    while (at > 0 && heap[(at - 1) >> 1] > v) {
      heap[at] = heap[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    heap[at] = v;
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      let at = 0;
      while (2 * at + 1 < heap.length) {
        let child = 2 * at + 1;
        if (child + 1 < heap.length && heap[child + 1] < heap[child]) child++;
        if (heap[child] >= last) break;
        heap[at] = heap[child];
        at = child;
      }
      heap[at] = last;
    }
    return top;
  };
  const answer = [];
  for (let i = 0; i < q; i++) {
    const x = room[i];
    if (kind[i] === 1) {
      push(where[x]);
      where[x] = 0;
    } else {
      where[x] = pop();
      answer.push(where[x]);
    }
  }
  let wrong = 0;
  for (let x = 1; x <= n; x++) if (where[x] !== 0 && where[x] !== x) wrong++;
  answer.push(wrong);
  return answer;
}

const n = data[0];
const q = data[1];
const kind = [];
const room = [];
for (let i = 0; i < q; i++) {
  kind.push(data[2 + 2 * i]);
  room.push(data[3 + 2 * i]);
}
console.log(keyBoard(n, q, kind, room).join("\n"));
