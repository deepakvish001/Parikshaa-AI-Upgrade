const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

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

// changes holds [word, x]. Return [longest, how many] after each change.
function longestBlocks(len, changes) {
  const posts = new Sorted(), sizes = new Sorted(), count = new Map();
  const change = (size, step) => {
    const before = count.get(size) || 0;
    if (!before) sizes.add(size);
    if (before + step) count.set(size, before + step);
    else { count.delete(size); sizes.remove(size); }
  };
  posts.add(0);
  posts.add(len);
  change(len, 1);
  return changes.map(([op, x]) => {
    const l = posts.below(x), r = posts.ceil(x + 1);
    if (op === "add") {
      change(r - l, -1);
      change(x - l, 1);
      change(r - x, 1);
      posts.add(x);
    } else {
      change(x - l, -1);
      change(r - x, -1);
      change(r - l, 1);
      posts.remove(x);
    }
    return [sizes.last(), count.get(sizes.last())];
  });
}

const changes = [];
for (let i = 2; i < data.length; i += 2) changes.push([data[i], Number(data[i + 1])]);
console.log(longestBlocks(Number(data[0]), changes).map((p) => p.join(" ")).join("\n"));
