const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class MinHeap {
  constructor() {
    this.items = [];
  }
  push(value) {
    const items = this.items;
    let x = items.push(value) - 1;
    while (x > 0) {
      const up = (x - 1) >> 1;
      if (items[up] <= value) break;
      items[x] = items[up];
      x = up;
    }
    items[x] = value;
  }
  pop() {
    const items = this.items;
    const top = items[0];
    const value = items.pop();
    if (items.length === 0) return top;
    let x = 0;
    for (;;) {
      let child = 2 * x + 1;
      if (child >= items.length) break;
      if (child + 1 < items.length && items[child + 1] < items[child]) child++;
      if (items[child] >= value) break;
      items[x] = items[child];
      x = child;
    }
    items[x] = value;
    return top;
  }
}

// b[t - 1] is the grant of day t; group i has last day d[i] and pays w[i]. Return the income.
function bestSeason(m, b, d, w) {
  const due = Array.from({ length: m + 1 }, () => []);
  d.forEach((last, i) => due[last].push(w[i]));
  let income = 0;
  const groups = new MinHeap();
  for (let t = 1; t <= m; t++) {
    for (const pay of due[t]) {
      groups.push(pay);
      income += pay;
      if (groups.items.length > t) income -= groups.pop();
    }
  }
  const days = new MinHeap();
  let able = 0; // groups that can come on day t or later
  for (let t = m; t >= 1; t--) {
    able += due[t].length;
    days.push(b[t - 1]);
    income += b[t - 1];
    if (days.items.length > able) income -= days.pop();
  }
  return income;
}

const [m, n] = data;
const d = [];
const w = [];
for (let i = 0; i < n; i++) {
  d.push(data[2 + m + 2 * i]);
  w.push(data[3 + m + 2 * i]);
}
console.log(bestSeason(m, data.slice(2, 2 + m), d, w));
