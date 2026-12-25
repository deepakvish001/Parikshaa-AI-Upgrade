const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A heap in an array, the smallest value on top.
function push(h, x) {
  let i = h.length;
  h.push(x);
  while (i > 0 && h[(i - 1) >> 1] > x) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = x;
}

// Put x in and take the smallest out.
function pushPop(h, x) {
  if (h.length === 0 || h[0] >= x) return x;
  const top = h[0];
  let i = 0;
  while (2 * i + 1 < h.length) {
    let j = 2 * i + 1;
    if (j + 1 < h.length && h[j + 1] < h[j]) j++;
    if (h[j] >= x) break;
    h[i] = h[j];
    i = j;
  }
  h[i] = x;
  return top;
}

class Cost {
  constructor() {
    this.left = []; // bends where f falls, negated
    this.right = []; // bends where f rises
    this.moveLeft = 0;
    this.moveRight = 0;
    this.lowest = 0;
  }
  // add max(0, a - x)
  addFalling(a) {
    const r = pushPop(this.right, a - this.moveRight) + this.moveRight;
    push(this.left, this.moveLeft - r);
    this.lowest += a - r;
  }
  // add max(0, x - a)
  addRising(a) {
    const l = this.moveLeft - pushPop(this.left, this.moveLeft - a);
    push(this.right, l - this.moveRight);
    this.lowest += l - a;
  }
}

// Index 0 is not used; up, low and high start at index 2. Return the least cost.
function leastShift(n, depth, up, low, high) {
  const state = new Array(n + 1).fill(null);
  for (let v = n; v >= 1; v--) {
    let mine = state[v] || new Cost();
    state[v] = null;
    mine.addFalling(depth[v]);
    mine.addRising(depth[v]);
    if (v === 1) return mine.lowest;
    mine.moveLeft -= high[v];
    mine.moveRight -= low[v];
    let other = state[up[v]];
    if (other === null) {
      state[up[v]] = mine;
      continue;
    }
    if (other.left.length < mine.left.length) [mine, other] = [other, mine];
    other.lowest += mine.lowest;
    for (const y of mine.left) other.addFalling(mine.moveLeft - y);
    for (const y of mine.right) other.addRising(mine.moveRight + y);
    state[up[v]] = other;
  }
  return 0;
}

const n = data[0];
const depth = [0, ...data.slice(1, n + 1)];
const up = [0, 0];
const low = [0, 0];
const high = [0, 0];
for (let i = 2; i <= n; i++) {
  const at = n + 1 + 3 * (i - 2);
  up.push(data[at]);
  low.push(data[at + 1]);
  high.push(data[at + 2]);
}
console.log(String(leastShift(n, depth, up, low, high)));
