const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A binary min-heap with a "less" function, because JavaScript has no priority queue.
class Heap {
  constructor(less) {
    this.a = [];
    this.less = less;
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
      if (!this.less(a[i], a[p])) break;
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
        if (l < a.length && this.less(a[l], a[b])) b = l;
        if (r < a.length && this.less(a[r], a[b])) b = r;
        if (b === i) break;
        [a[b], a[i]] = [a[i], a[b]];
        i = b;
      }
    }
    return top;
  }
}

// Jobs go in order of arrival minute, and on a tie in order of job number.
// All minutes stay below 2^53 (the total wait is at most about 5 * 10^15), so Numbers are exact.
function runShop(m, arrive, dur) {
  const n = arrive.length;
  const order = Array.from({ length: n }, (_, j) => j);
  order.sort((a, b) => (arrive[a] !== arrive[b] ? arrive[a] - arrive[b] : a - b));
  const freeM = new Heap((x, y) => x < y);
  for (let id = 1; id <= m; id++) freeM.push(id);
  const busy = new Heap((x, y) => (x[0] !== y[0] ? x[0] < y[0] : x[1] < y[1]));
  const jobsDone = new Array(m + 1).fill(0);
  let totalWait = 0;
  let lastEnd = 0;
  for (const job of order) {
    const s = arrive[job];
    const d = dur[job];
    while (busy.size() > 0 && busy.top()[0] <= s) freeM.push(busy.pop()[1]);
    let mid;
    let start;
    if (freeM.size() > 0) {
      mid = freeM.pop();
      start = s;
    } else {
      const top = busy.pop();
      mid = top[1];
      start = top[0];
    }
    totalWait += start - s;
    busy.push([start + d, mid]);
    jobsDone[mid]++;
    lastEnd = Math.max(lastEnd, start + d);
  }
  let busiest = 1;
  for (let id = 2; id <= m; id++) if (jobsDone[id] > jobsDone[busiest]) busiest = id;
  return [totalWait, lastEnd, busiest];
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos]);
  const m = Number(data[pos + 1]);
  pos += 2;
  const arrive = new Array(n);
  const dur = new Array(n);
  for (let j = 0; j < n; j++) {
    arrive[j] = Number(data[pos]);
    dur[j] = Number(data[pos + 1]);
    pos += 2;
  }
  out.push(runShop(m, arrive, dur).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
