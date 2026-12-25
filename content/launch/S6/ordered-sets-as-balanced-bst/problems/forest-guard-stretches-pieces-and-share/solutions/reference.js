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

// orders holds [l, r, g]. Return [pieces, kilometres of g] after each.
function guardPath(n, orders) {
  const starts = new Sorted();
  const owner = new Map([[1, 0]]);
  const held = new Map([[0, n]]);
  starts.add(1);
  const cut = (x) => {
    if (x <= n && !owner.has(x)) { owner.set(x, owner.get(starts.below(x))); starts.add(x); }
  };
  const drop = (x) => { starts.remove(x); owner.delete(x); };
  return orders.map(([l, r, g]) => {
    cut(l);
    cut(r + 1);
    for (let at = l; at !== undefined && at <= r; ) {
      const after = starts.ceil(at + 1);
      const who = owner.get(at);
      held.set(who, held.get(who) - ((after === undefined ? n + 1 : after) - at));
      drop(at);
      at = after;
    }
    starts.add(l);
    owner.set(l, g);
    held.set(g, (held.get(g) || 0) + r - l + 1);
    const right = starts.ceil(l + 1), left = starts.below(l);
    if (right !== undefined && owner.get(right) === g) drop(right);
    if (left !== undefined && owner.get(left) === g) drop(l);
    return [starts.size, held.get(g)];
  });
}

const orders = [];
for (let i = 2; i < data.length; i += 3) orders.push([data[i], data[i + 1], data[i + 2]]);
console.log(guardPath(data[0], orders).map((p) => p.join(" ")).join("\n"));
