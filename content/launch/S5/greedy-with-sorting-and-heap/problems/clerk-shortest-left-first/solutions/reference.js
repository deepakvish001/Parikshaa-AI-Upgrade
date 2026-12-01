const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small min-heap of numbers. JavaScript has no priority queue.
class MinHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let b = i;
        if (l < a.length && a[l] < a[b]) b = l;
        if (r < a.length && a[r] < a[b]) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

// Always work on the waiting request with the least work left; pause it when a new one arrives.
// The total stays below 2^53 (about 2 * 10^15 at most), so plain Numbers are exact.
function smallestTotal(arrive, need) {
  const n = arrive.length;
  const order = Array.from({ length: n }, (_, j) => j).sort((a, b) => arrive[a] - arrive[b]);
  const left = new MinHeap();
  let i = 0, time = 0, total = 0;
  while (i < n || left.size > 0) {
    if (left.size === 0 && time < arrive[order[i]]) time = arrive[order[i]];
    while (i < n && arrive[order[i]] <= time) left.push(need[order[i++]]);
    let rem = left.pop();
    if (i === n || time + rem <= arrive[order[i]]) {
      time += rem;
      total += time;
    } else {
      const nxt = arrive[order[i]];
      rem -= nxt - time;
      time = nxt;
      left.push(rem);
    }
  }
  return total;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const arrive = new Array(n), need = new Array(n);
  for (let j = 0; j < n; j++) {
    arrive[j] = Number(data[pos++]);
    need[j] = Number(data[pos++]);
  }
  out.push(String(smallestTotal(arrive, need)));
}
process.stdout.write(out.join("\n") + "\n");
