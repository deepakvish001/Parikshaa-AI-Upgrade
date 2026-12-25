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

// messages holds [word, t, m]. Return the trains shown by every "board".
function lateBoard(messages) {
  const late = new Map();
  const order = new Sorted();
  const boards = [];
  const width = 1000000;
  for (const [word, t, m] of messages) {
    if (word === "board") {
      const shown = [];
      for (let key = order.first(); key !== undefined && shown.length < 3; key = order.ceil(key + 1))
        shown.push(((key % width) + width) % width);
      boards.push(shown);
      continue;
    }
    let total = m;
    if (late.has(t)) {
      order.remove(-late.get(t) * width + t);
      total += late.get(t);
      late.delete(t);
    }
    if (word === "delay") {
      late.set(t, total);
      order.add(-total * width + t);
    }
  }
  return boards;
}

const messages = [];
for (let i = 1; i < data.length; ) {
  const word = data[i];
  const t = word === "board" ? 0 : Number(data[i + 1]);
  const m = word === "delay" ? Number(data[i + 2]) : 0;
  messages.push([word, t, m]);
  i += word === "delay" ? 3 : word === "arrive" ? 2 : 1;
}
console.log(lateBoard(messages).map((s) => (s.length ? s.join(" ") : "-1")).join("\n"));
