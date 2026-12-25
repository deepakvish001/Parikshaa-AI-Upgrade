const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const WALL = 1e15;

// a heap of bends { key: place - shift, weight }, the largest place on top
class Side {
  constructor() {
    this.a = [];
    this.shift = 0;
    this.push(0, WALL);
  }
  push(key, weight) {
    const a = this.a;
    let i = a.length;
    const item = { key, weight };
    a.push(item);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p].key >= key) break;
      a[i] = a[p];
      i = p;
    }
    a[i] = item;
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
      if (c + 1 < a.length && a[c + 1].key > a[c].key) c++;
      if (a[c].key <= last.key) break;
      a[i] = a[c];
      i = c;
    }
    a[i] = last;
    return top;
  }
}

// adds a bend of this weight at 0 and moves the same weight from the top of one side to the other
function passOver(source, target, weight) {
  let extra = 0;
  source.push(-source.shift, weight);
  while (weight > 0) {
    const top = source.pop();
    const use = Math.min(top.weight, weight);
    const place = top.key + source.shift;
    extra += use * place;
    const there = -place - target.shift;
    if (target.a[0].key === there) target.a[0].weight += use; // the same bend, cut before
    else target.push(there, use);
    if (top.weight > use) source.push(top.key, top.weight - use);
    weight -= use;
  }
  return extra;
}

// Fort i has have[i] and needs low[i]..high[i]; toll[i] is for the road between forts i and i + 1.
function cheapestSupply(have, low, high, toll) {
  const add = (list) => list.reduce((x, y) => x + y, 0);
  const sum = add(have);
  if (sum < add(low) || sum > add(high)) return -1;
  const falling = new Side();
  const rising = new Side(); // keeps its places with the opposite sign
  let lowest = 0;
  const n = have.length;
  for (let i = 0; i < n; i++) {
    falling.shift += have[i] - high[i];
    rising.shift += low[i] - have[i];
    if (i === n - 1) break;
    lowest += passOver(falling, rising, toll[i]);
    lowest += passOver(rising, falling, toll[i]);
  }
  for (const side of [falling, rising]) {
    for (const { key, weight } of side.a) {
      if (key + side.shift > 0) lowest += (key + side.shift) * weight;
    }
  }
  return lowest;
}

const n = data[0];
const have = [];
const low = [];
const high = [];
for (let i = 0; i < n; i++) {
  have.push(data[1 + 3 * i]);
  low.push(data[2 + 3 * i]);
  high.push(data[3 + 3 * i]);
}
console.log(String(cheapestSupply(have, low, high, data.slice(1 + 3 * n))));
