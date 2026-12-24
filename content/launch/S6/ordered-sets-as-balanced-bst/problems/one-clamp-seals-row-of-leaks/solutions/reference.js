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

// events holds [kind, x, w]. Return [p, sealed] for every clamp.
function fixLeaks(events) {
  const leaks = new Sorted();
  const answers = [];
  for (const [kind, x, w] of events) {
    let at = leaks.ceil(x);
    if (kind === "leak") { if (at !== x) leaks.add(x); continue; }
    const p = at === undefined ? -1 : at;
    let sealed = 0;
    while (at !== undefined && at <= p + w) {
      leaks.remove(at);
      sealed++;
      at = leaks.ceil(at);
    }
    answers.push([p, sealed]);
  }
  return answers;
}

const events = [];
for (let i = 1; i < data.length; ) {
  const clamp = data[i] === "clamp";
  events.push([data[i], Number(data[i + 1]), clamp ? Number(data[i + 2]) : 0]);
  i += clamp ? 3 : 2;
}
console.log(fixLeaks(events).map((p) => p.join(" ")).join("\n"));
