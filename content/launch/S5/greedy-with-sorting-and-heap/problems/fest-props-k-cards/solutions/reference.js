const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small min-heap of [key, index] pairs. JavaScript has no priority queue.
class MinHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  top() { return this.a[0]; }
  less(x, y) { return x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]); }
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
        const l = 2 * i + 1, r = l + 1;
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

// Each step buys the cheaper of: the cheapest prop at full price, or the cheapest card price
// plus the cheapest way to get a card (an unused card costs 0; taking one back costs full - card).
// Money stays below 2^53, so plain Numbers are exact.
function mostProps(full, card, k, budget) {
  const n = full.length;
  const bought = new Uint8Array(n);
  const byFull = new MinHeap(), byCard = new MinHeap(), freeCard = new MinHeap();
  for (let i = 0; i < n; i++) {
    byFull.push([full[i], i]);
    byCard.push([card[i], i]);
  }
  for (let j = 0; j < k; j++) freeCard.push([0, j]);
  let count = 0;
  for (;;) {
    while (byFull.size > 0 && bought[byFull.top()[1]]) byFull.pop();
    while (byCard.size > 0 && bought[byCard.top()[1]]) byCard.pop();
    if (byFull.size === 0) break;
    const fullCost = byFull.top()[0];
    const cardOk = freeCard.size > 0;
    const cardCost = cardOk ? byCard.top()[0] + freeCard.top()[0] : 0;
    if (cardOk && cardCost < fullCost) {
      if (cardCost > budget) break;
      budget -= cardCost;
      const i = byCard.pop()[1];
      freeCard.pop();
      freeCard.push([full[i] - card[i], i]);
      bought[i] = 1;
    } else {
      if (fullCost > budget) break;
      budget -= fullCost;
      const i = byFull.pop()[1];
      bought[i] = 1;
    }
    count++;
  }
  return count;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]), k = Number(data[pos++]), m = Number(data[pos++]);
  const full = new Array(n), card = new Array(n);
  for (let j = 0; j < n; j++) {
    full[j] = Number(data[pos++]);
    card[j] = Number(data[pos++]);
  }
  out.push(String(mostProps(full, card, k, m)));
}
process.stdout.write(out.join("\n") + "\n");
