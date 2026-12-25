const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Heap {
  constructor() { this.h = []; }
  push(v) {
    const h = this.h;
    let i = h.length;
    h.push(v);
    while (i > 0 && h[(i - 1) >> 1] > v) {
      h[i] = h[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    h[i] = v;
  }
  pop() {
    const h = this.h;
    const top = h[0];
    const v = h.pop();
    if (!h.length) return top;
    let i = 0;
    while (2 * i + 1 < h.length) {
      let c = 2 * i + 1;
      if (c + 1 < h.length && h[c + 1] < h[c]) c++;
      if (v <= h[c]) break;
      h[i] = h[c];
      i = c;
    }
    h[i] = v;
    return top;
  }
}

class LockerPlanner {
  constructor() {
    this.low = new Heap();
    this.high = new Heap();
    this.lowSum = 0;
    this.highSum = 0;
  }
  add(x) {
    const { low, high } = this;
    if (low.h.length && x > -low.h[0]) {
      high.push(x);
      this.highSum += x;
    } else {
      low.push(-x);
      this.lowSum += x;
    }
    if (low.h.length > high.h.length + 1) {
      const v = -low.pop();
      high.push(v);
      this.lowSum -= v;
      this.highSum += v;
    } else if (high.h.length > low.h.length) {
      const v = high.pop();
      low.push(-v);
      this.highSum -= v;
      this.lowSum += v;
    }
    const spot = -low.h[0];
    return [spot, spot * low.h.length - this.lowSum + this.highSum - spot * high.h.length];
  }
}

const planner = new LockerPlanner();
const out = [];
for (let i = 0; i < data[0]; i++) out.push(planner.add(data[1 + i]).join(" "));
console.log(out.join("\n"));
