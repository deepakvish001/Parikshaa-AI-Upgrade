const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class PriceMemory {
  // A circle through node 0: nxt[0] is the newest item, prv[0] the oldest. Size 0 means not stored.
  constructor(space) {
    this.space = space;
    this.total = 0;
    this.prv = new Int32Array(100001);
    this.nxt = new Int32Array(100001);
    this.price = new Int32Array(100001);
    this.units = new Int32Array(100001);
  }
  takeOut(x) {
    this.nxt[this.prv[x]] = this.nxt[x];
    this.prv[this.nxt[x]] = this.prv[x];
  }
  putFirst(x) {
    this.prv[x] = 0;
    this.nxt[x] = this.nxt[0];
    this.prv[this.nxt[0]] = x;
    this.nxt[0] = x;
  }
  save(item, price, size) {
    if (this.units[item]) {
      this.takeOut(item);
      this.total -= this.units[item];
    }
    this.price[item] = price;
    this.units[item] = size;
    this.putFirst(item);
    this.total += size;
    let removed = 0;
    while (this.total > this.space) {
      const old = this.prv[0];
      this.takeOut(old);
      this.total -= this.units[old];
      this.units[old] = 0;
      removed++;
    }
    return removed;
  }
  lookUp(item) {
    if (!this.units[item]) return -1;
    this.takeOut(item);
    this.putFirst(item);
    return this.price[item];
  }
}

let at = 0;
const memory = new PriceMemory(Number(data[at++]));
let q = Number(data[at++]);
const out = [];
while (q--) {
  const op = data[at++];
  const item = Number(data[at++]);
  if (op === "L") out.push(memory.lookUp(item));
  else {
    const price = Number(data[at++]);
    out.push(memory.save(item, price, Number(data[at++])));
  }
}
console.log(out.join("\n"));
