const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Heap {
  constructor() {
    this.a = [];
  }
  push(x) {
    const a = this.a;
    let i = a.length;
    a.push(x);
    while (i > 0 && a[(i - 1) >> 1] > x) {
      a[i] = a[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    a[i] = x;
  }
  pop() {
    const a = this.a, top = a[0], x = a.pop(), len = a.length;
    if (len === 0) return top;
    let i = 0;
    while (2 * i + 1 < len) {
      let c = 2 * i + 1;
      if (c + 1 < len && a[c + 1] < a[c]) c++;
      if (a[c] >= x) break;
      a[i] = a[c];
      i = c;
    }
    a[i] = x;
    return top;
  }
}

// Return the n temperatures with the smallest total loss.
function heatPlan(n, best, weight, change) {
  const amount = weight.map((w) => 2 * w);
  const cold = new Heap(), hot = new Heap();
  // Takes `much` slope from the outer end; returns the place of the last cut.
  const cut = (heap, much, place) => {
    while (much > 0) {
      const at = Math.floor(heap.a[0] / 65536), i = heap.a[0] - at * 65536;
      const part = Math.min(much, amount[i]);
      if (part > 0) {
        amount[i] -= part;
        much -= part;
        place = at;
      }
      if (amount[i] === 0) heap.pop();
    }
    return place;
  };
  const least = [], most = [];
  let left = 0, right = 0;
  for (let i = 0; i < n; i++) {
    cold.push(best[i] * 65536 + i);
    hot.push(-best[i] * 65536 + i);
    const limit = i + 1 < n ? change[i] : 0;
    left -= weight[i];
    right += weight[i];
    least.push(cut(cold, -limit - left, 1));
    most.push(-cut(hot, right - limit, -1000000));
    left = Math.max(left, -limit);
    right = Math.min(right, limit);
  }
  const plan = new Array(n);
  let x = least[n - 1];
  for (let i = n - 1; i >= 0; i--) {
    x = Math.min(Math.max(x, least[i]), most[i]);
    plan[i] = x;
  }
  return plan;
}

const n = data[0];
const best = data.slice(1, n + 1), weight = data.slice(n + 1, 2 * n + 1), change = data.slice(2 * n + 1);
const plan = heatPlan(n, best, weight, change);
let loss = 0;
for (let i = 0; i < n; i++) {
  loss += Math.abs(plan[i] - best[i]) * weight[i];
  if (i + 1 < n) loss += Math.abs(plan[i + 1] - plan[i]) * change[i];
}
console.log(loss);
console.log(plan.join(" "));
