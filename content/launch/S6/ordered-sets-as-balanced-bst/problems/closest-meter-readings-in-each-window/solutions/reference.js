const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A sorted multiset of numbers kept as small sorted blocks.
class Sorted {
  constructor() { this.blocks = []; this.size = 0; }
  static spot(a, x) {
    let lo = 0, hi = a.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < x) lo = m + 1; else hi = m; }
    return lo;
  }
  block(x) {
    let lo = 0, hi = this.blocks.length;
    while (lo < hi) { const m = (lo + hi) >> 1, a = this.blocks[m]; if (a[a.length - 1] < x) lo = m + 1; else hi = m; }
    return lo;
  }
  add(x) {
    this.size++;
    if (!this.blocks.length) { this.blocks.push([x]); return; }
    const i = Math.min(this.block(x), this.blocks.length - 1), a = this.blocks[i];
    a.splice(Sorted.spot(a, x), 0, x);
    if (a.length > 600) this.blocks.splice(i, 1, a.slice(0, 300), a.slice(300));
  }
  remove(x) {
    const i = this.block(x);
    if (i === this.blocks.length) return false;
    const a = this.blocks[i], j = Sorted.spot(a, x);
    if (a[j] !== x) return false;
    a.splice(j, 1);
    if (!a.length) this.blocks.splice(i, 1);
    this.size--;
    return true;
  }
  ceil(x) {
    const i = this.block(x);
    return i === this.blocks.length ? undefined : this.blocks[i][Sorted.spot(this.blocks[i], x)];
  }
  below(x) {
    const i = this.block(x);
    if (i < this.blocks.length) { const j = Sorted.spot(this.blocks[i], x); if (j > 0) return this.blocks[i][j - 1]; }
    if (i === 0) return undefined;
    const a = this.blocks[i - 1];
    return a[a.length - 1];
  }
  first() { return this.size ? this.blocks[0][0] : undefined; }
  last() { if (!this.size) return undefined; const a = this.blocks[this.blocks.length - 1]; return a[a.length - 1]; }
}

// Return [smallest difference, how many] for every group of k readings.
function closestReadings(a, k) {
  const vals = new Sorted(), gaps = new Sorted(), count = new Map();
  const change = (d, step) => {
    const before = count.get(d) || 0;
    if (!before) gaps.add(d);
    if (before + step) count.set(d, before + step);
    else { count.delete(d); gaps.remove(d); }
  };
  const answers = [];
  a.forEach((x, right) => {
    const p = vals.below(x + 1), s = vals.ceil(x + 1);
    if (p !== undefined && s !== undefined) change(s - p, -1);
    if (p !== undefined) change(x - p, 1);
    if (s !== undefined) change(s - x, 1);
    vals.add(x);
    if (right >= k) {
      const old = a[right - k];
      vals.remove(old);
      const l = vals.below(old + 1), r = vals.ceil(old + 1);
      if (l !== undefined) change(old - l, -1);
      if (r !== undefined) change(r - old, -1);
      if (l !== undefined && r !== undefined) change(r - l, 1);
    }
    if (right >= k - 1) answers.push([gaps.first(), count.get(gaps.first())]);
  });
  return answers;
}

console.log(closestReadings(data.slice(2), data[1]).map((p) => p.join(" ")).join("\n"));
