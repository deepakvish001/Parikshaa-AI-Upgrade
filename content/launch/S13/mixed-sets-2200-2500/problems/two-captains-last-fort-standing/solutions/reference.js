const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const WALL = 1e12;

class Heap {
  constructor() {
    this.a = [];
  }
  push(x) {
    const a = this.a;
    let i = a.length;
    a.push(x);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] <= x) break;
      a[i] = a[p];
      i = p;
    }
    a[i] = x;
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length === 0) return top;
    let i = 0;
    for (;;) {
      let c = 2 * i + 1;
      if (c >= a.length) break;
      if (c + 1 < a.length && a[c + 1] < a[c]) c++;
      if (a[c] >= last) break;
      a[i] = a[c];
      i = c;
    }
    a[i] = last;
    return top;
  }
}

// blocks = [[sacks, count], ...], orders = [[letter, turns], ...] in the order of play. Return the last store.
function lastStore(blocks, orders) {
  const values = [...new Set(blocks.map(([sacks]) => sacks))].sort((x, y) => x - y);
  const enough = (need) => {
    // even groups are zeros, odd groups are ones; walls of zeros stand at both ends
    const size = [WALL];
    const start = [1 - WALL];
    let at = 1;
    for (const [sacks, amount] of blocks) {
      if (sacks >= need === (size.length % 2 === 1)) {
        size.push(amount);
        start.push(at);
      } else {
        size[size.length - 1] += amount;
      }
      at += amount;
    }
    if (size.length % 2 === 1) {
      size[size.length - 1] += WALL;
    } else {
      size.push(WALL);
      start.push(at);
    }
    const g = size.length;
    const before = new Int32Array(g);
    const after = new Int32Array(g);
    const gone = new Uint8Array(g);
    const heaps = [new Heap(), new Heap()];
    for (let i = 0; i < g; i++) {
      before[i] = i - 1;
      after[i] = i + 1;
      if (i > 0 && i < g - 1) heaps[i % 2].push(size[i] * 65536 + i);
    }
    let won = 0;
    let lost = 0;
    for (let j = orders.length - 1; j >= 0; j--) {
      const kind = orders[j][0] === "A" ? 0 : 1;
      if (kind === 0) won += orders[j][1];
      else lost += orders[j][1];
      const shift = kind === 0 ? won - lost : lost - won;
      const heap = heaps[kind];
      while (heap.a.length > 0 && Math.floor(heap.a[0] / 65536) <= shift) {
        const item = heap.pop();
        const length = Math.floor(item / 65536);
        const i = item - length * 65536;
        if (gone[i] || size[i] !== length) continue;
        const left = before[i];
        const right = after[i];
        gone[i] = gone[right] = 1;
        size[left] += size[i] + size[right];
        after[left] = after[right];
        if (after[left] < g) before[after[left]] = left;
        if (size[left] < WALL / 2) heaps[1 - kind].push(size[left] * 65536 + left);
      }
    }
    let i = 0;
    while (after[i] < g && start[after[i]] - (after[i] % 2 ? won : lost) <= 1) i = after[i];
    return i % 2 === 1;
  };
  let lo = 0;
  let hi = values.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (enough(values[mid])) lo = mid;
    else hi = mid - 1;
  }
  return values[lo];
}

const m = Number(data[0]);
const k = Number(data[1]);
const blocks = [];
const orders = [];
for (let i = 0; i < m; i++) blocks.push([Number(data[2 + 2 * i]), Number(data[3 + 2 * i])]);
for (let j = 0; j < k; j++) orders.push([data[2 + 2 * m + 2 * j], Number(data[3 + 2 * m + 2 * j])]);
console.log(String(lastStore(blocks, orders)));
