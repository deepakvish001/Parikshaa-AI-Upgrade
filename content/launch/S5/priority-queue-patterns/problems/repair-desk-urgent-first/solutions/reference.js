const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A binary heap of job numbers with a "before" function, because JavaScript has no priority queue.
class Heap {
  constructor(before) {
    this.a = [];
    this.before = before;
  }
  size() {
    return this.a.length;
  }
  top() {
    return this.a[0];
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.before(a[i], a[p])) break;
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
        const l = 2 * i + 1;
        const r = l + 1;
        let b = i;
        if (l < a.length && this.before(a[l], a[b])) b = l;
        if (r < a.length && this.before(a[r], a[b])) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

// Event loop with pauses. The total wait stays below about 5 * 10^15 < 2^53, so Numbers are exact.
function runDesk(arrive, need, urg) {
  const n = arrive.length;
  const before = (a, b) => {
    if (urg[a] !== urg[b]) return urg[a] > urg[b];
    if (arrive[a] !== arrive[b]) return arrive[a] < arrive[b];
    return a < b;
  };
  const order = Array.from({ length: n }, (_, j) => j);
  order.sort((a, b) => (arrive[a] !== arrive[b] ? arrive[a] - arrive[b] : a - b));
  const heap = new Heap(before);
  const rem = need.slice();
  const done = [];
  let totalWait = 0;
  let pauses = 0;
  let now = 0;
  let nxt = 0;
  let running = -1;
  while (done.length < n) {
    if (running === -1) {
      if (heap.size() === 0 && nxt < n) now = Math.max(now, arrive[order[nxt]]);
      while (nxt < n && arrive[order[nxt]] <= now) heap.push(order[nxt++]);
      running = heap.pop();
    }
    const end = now + rem[running];
    if (nxt === n || end <= arrive[order[nxt]]) {
      now = end;
      rem[running] = 0;
      done.push(running + 1);
      totalWait += now - arrive[running] - need[running];
      running = -1;
    } else {
      const t = arrive[order[nxt]];
      rem[running] -= t - now;
      now = t;
      while (nxt < n && arrive[order[nxt]] === now) heap.push(order[nxt++]);
      if (before(heap.top(), running)) {
        heap.push(running);
        pauses++;
        running = -1;
      }
    }
  }
  return [done, totalWait, pauses];
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const arrive = new Array(n);
  const need = new Array(n);
  const urg = new Array(n);
  for (let j = 0; j < n; j++) {
    arrive[j] = Number(data[pos]);
    need[j] = Number(data[pos + 1]);
    urg[j] = Number(data[pos + 2]);
    pos += 3;
  }
  const [done, wait, pauses] = runDesk(arrive, need, urg);
  out.push(done.join(" "));
  out.push(`${wait} ${pauses}`);
}
process.stdout.write(out.join("\n") + "\n");
