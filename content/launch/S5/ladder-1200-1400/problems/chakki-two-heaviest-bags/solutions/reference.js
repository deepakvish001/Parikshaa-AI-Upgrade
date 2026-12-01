const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// A max-heap of weights: heap[0] is the heaviest bag. Weights stay below 2^53, so Numbers are exact.
function millBags(w) {
  const heap = [];
  const push = (v) => {
    let i = heap.length;
    heap.push(v);
    while (i > 0 && heap[(i - 1) >> 1] < heap[i]) {
      const p = (i - 1) >> 1;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const end = heap.pop();
    if (heap.length > 0) {
      heap[0] = end;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let big = i;
        if (l < heap.length && heap[l] > heap[big]) big = l;
        if (r < heap.length && heap[r] > heap[big]) big = r;
        if (big === i) break;
        [heap[i], heap[big]] = [heap[big], heap[i]];
        i = big;
      }
    }
    return top;
  };
  for (const x of w) push(x);
  let rounds = 0;
  while (heap.length >= 2) {
    const x = pop();
    const y = pop();
    rounds++;
    if (x !== y) push(x - y);
  }
  return [rounds, heap.length > 0 ? heap[0] : 0];
}

const n = Number(data[0]);
const w = [];
for (let i = 0; i < n; i++) w.push(Number(data[1 + i]));
const [rounds, last] = millBags(w);
process.stdout.write(rounds + " " + last + "\n");
