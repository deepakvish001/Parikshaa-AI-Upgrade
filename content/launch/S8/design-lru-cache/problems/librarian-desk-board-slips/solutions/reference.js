const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class BoardSlips {
  // A circle through node 0: nxt[0] is the newest book, prv[0] the oldest. Shelf 0 means no slip.
  constructor(capacity) {
    this.capacity = capacity;
    this.used = 0;
    this.prv = new Int32Array(100001);
    this.nxt = new Int32Array(100001);
    this.shelf = new Int32Array(100001);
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
  lookUp(book) {
    if (!this.shelf[book]) return -1;
    this.takeOut(book);
    this.putFirst(book);
    return this.shelf[book];
  }
  write(book, shelf) {
    if (this.shelf[book]) {
      this.takeOut(book);
    } else if (this.used === this.capacity) {
      const old = this.prv[0];
      this.takeOut(old);
      this.shelf[old] = 0;
    } else {
      this.used++;
    }
    this.shelf[book] = shelf;
    this.putFirst(book);
  }
}

let at = 0;
const board = new BoardSlips(Number(data[at++]));
let q = Number(data[at++]);
const out = [];
while (q--) {
  const op = data[at++];
  const book = Number(data[at++]);
  if (op === "L") out.push(board.lookUp(book));
  else board.write(book, Number(data[at++]));
}
console.log(out.join("\n"));
