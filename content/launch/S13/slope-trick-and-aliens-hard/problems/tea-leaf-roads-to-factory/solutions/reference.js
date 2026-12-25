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

// Lists are 1-based. Return the largest profit, or null if it is impossible.
function leafProfit(n, stock, price, parent, toll, low, high) {
  const B = 32768;
  const kilos = stock.slice(); // what is still free of the leaves of each place
  const branch = [null];
  for (let i = 1; i <= n; i++) {
    // the same gains, smallest first and largest first; true gain = stored gain - fall
    const b = { small: new Heap(), large: new Heap(), fall: 0, free: stock[i], locked: 0, sure: 0 };
    b.small.push(price[i] * B + i);
    b.large.push(-price[i] * B + i);
    branch.push(b);
  }
  // Removes `much` kg from the top of the heap; returns the sum of their stored gains.
  const take = (heap, much) => {
    let got = 0;
    while (much > 0) {
      const gain = Math.floor(heap.a[0] / B), i = heap.a[0] - gain * B;
      const part = Math.min(much, kilos[i]);
      kilos[i] -= part;
      much -= part;
      got += part * gain;
      if (kilos[i] === 0) heap.pop();
    }
    return got;
  };
  for (let v = n; v > 1; v--) {
    const b = branch[v], p = branch[parent[v]];
    if (b.locked > high[v] || b.locked + b.free < low[v]) return null;
    const extra = b.locked + b.free - high[v];
    if (extra > 0) {
      take(b.small, extra);
      b.free -= extra;
    }
    const more = low[v] - b.locked;
    if (more > 0) {
      b.sure += -take(b.large, more) - more * b.fall;
      b.locked += more;
      b.free -= more;
    }
    b.fall += toll[v];
    b.sure -= toll[v] * b.locked;
    const [big, tiny] = p.small.a.length < b.small.a.length ? [b, p] : [p, b];
    big.locked += tiny.locked;
    big.sure += tiny.sure;
    big.free += tiny.free;
    for (const code of tiny.small.a) {
      const stored = Math.floor(code / B), i = code - stored * B;
      if (kilos[i] === 0) continue;
      const gain = stored + big.fall - tiny.fall;
      big.small.push(gain * B + i);
      big.large.push(-gain * B + i);
    }
    branch[parent[v]] = big;
    branch[v] = null;
  }
  let profit = branch[1].sure;
  for (const code of branch[1].small.a) {
    const stored = Math.floor(code / B);
    profit += Math.max(0, stored - branch[1].fall) * kilos[code - stored * B];
  }
  return profit;
}

const n = data[0];
const column = (k) => {
  const out = [0, 0];
  for (let i = 2 * n + 1 + k; i < data.length; i += 4) out.push(data[i]);
  return out;
};
const stock = [0, ...data.slice(1, n + 1)], price = [0, ...data.slice(n + 1, 2 * n + 1)];
const profit = leafProfit(n, stock, price, column(0), column(1), column(2), column(3));
console.log(profit === null ? "IMPOSSIBLE" : String(profit));
