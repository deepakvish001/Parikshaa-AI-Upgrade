const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class DishBoard {
  constructor() {
    this.have = new Int32Array(100001);
    this.older = new Int32Array(100001);
    this.newer = new Int32Array(100001);
    this.tail = new Int32Array(60002);
    this.up = new Int32Array(60002);
    this.down = new Int32Array(60002);
  }
  join(dish, c, after) {
    if (!this.tail[c]) {
      const higher = this.up[after];
      this.up[after] = c;
      this.down[c] = after;
      this.up[c] = higher;
      this.down[higher] = c;
    }
    const last = this.tail[c];
    this.older[dish] = last;
    this.newer[dish] = 0;
    if (last) this.newer[last] = dish;
    this.tail[c] = dish;
    this.have[dish] = c;
  }
  leave(dish) {
    const c = this.have[dish];
    const old = this.older[dish];
    const nw = this.newer[dish];
    if (old) this.newer[old] = nw;
    if (nw) this.older[nw] = old;
    else this.tail[c] = old;
    if (!this.tail[c]) {
      this.up[this.down[c]] = this.up[c];
      this.down[this.up[c]] = this.down[c];
    }
    this.have[dish] = 0;
  }
  order(dish) {
    const c = this.have[dish];
    if (c) this.leave(dish);
    this.join(dish, c + 1, !c || this.tail[c] ? c : this.down[c]);
    return c + 1;
  }
  cancel(dish) {
    const c = this.have[dish];
    if (!c) return 0;
    this.leave(dish);
    if (c > 1) this.join(dish, c - 1, this.down[c]);
    return c - 1;
  }
  drop(dish) {
    const c = this.have[dish];
    if (c) this.leave(dish);
    return c;
  }
  hottest() {
    return this.tail[this.down[0]];
  }
  coldest() {
    return this.tail[this.up[0]];
  }
}

let i = 0;
let q = Number(data[i++]);
const board = new DishBoard();
const out = [];
while (q--) {
  const op = data[i++];
  if (op === "H") out.push(board.hottest());
  else if (op === "L") out.push(board.coldest());
  else {
    const dish = Number(data[i++]);
    out.push(op === "O" ? board.order(dish) : op === "C" ? board.cancel(dish) : board.drop(dish));
  }
}
console.log(out.join("\n"));
