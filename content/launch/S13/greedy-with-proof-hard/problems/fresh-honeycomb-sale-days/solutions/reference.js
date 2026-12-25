const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Holds steps at 0..n-1; a node keeps the sum of its steps and the smallest prefix sum in it.
class Tree {
  constructor(steps) {
    this.size = 1;
    while (this.size < steps.length) this.size *= 2;
    this.total = new Float64Array(2 * this.size);
    steps.forEach((step, i) => (this.total[this.size + i] = step));
    this.least = this.total.slice();
    for (let x = this.size - 1; x > 0; x--) this.pull(x);
  }
  pull(x) {
    const { total, least } = this;
    total[x] = total[2 * x] + total[2 * x + 1];
    least[x] = Math.min(least[2 * x], total[2 * x] + least[2 * x + 1]);
  }
  add(at, by) {
    let x = this.size + at;
    this.total[x] += by;
    this.least[x] += by;
    for (x >>= 1; x > 0; x >>= 1) this.pull(x);
  }
  // smallest prefix sum that ends at 0..at
  minUpTo(at) {
    let x = this.size + at;
    let best = this.total[x];
    for (; x > 1; x >>= 1) {
      if (x & 1) best = Math.min(this.least[x - 1], this.total[x - 1] + best);
    }
    return best;
  }
  // smallest prefix sum that ends at 'at' or later
  minFrom(at) {
    let x = this.size + at;
    let before = 0;
    let run = this.total[x];
    let best = run;
    for (; x > 1; x >>= 1) {
      if (x & 1) {
        before += this.total[x - 1];
      } else {
        best = Math.min(best, run + this.least[x + 1]);
        run += this.total[x + 1];
      }
    }
    return before + best;
  }
}

// a[i], u[i] and p[i] belong to day i + 1. Return the largest income.
function bestIncome(n, D, a, u, p) {
  const endTree = new Tree(a); // A[r] - S[r]
  const startTree = new Tree(a.map((_, i) => (i > D ? -a[i - D - 1] : 0))); // S[l-1] - A[l-D-1]
  const order = Array.from({ length: n }, (_, i) => i).sort((x, y) => p[y] - p[x]);
  let income = 0;
  for (const day of order) {
    const sold = Math.min(u[day], endTree.minFrom(day) + startTree.minUpTo(day));
    income += sold * p[day];
    if (sold === 0) continue;
    endTree.add(day, -sold);
    if (day + 1 < n) startTree.add(day + 1, sold);
  }
  return income;
}

const [n, D] = data;
console.log(bestIncome(n, D, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), data.slice(2 + 2 * n)));
