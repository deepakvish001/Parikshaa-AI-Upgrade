const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class TokenBoard {
  constructor(k) {
    this.k = k;
    this.head = 0;
    this.held = 0;
    this.sum = 0;
    this.ring = new Array(k).fill(0);
  }

  pushLeft(x) {
    let out = -1;
    if (this.held === this.k) out = this.popRight();
    this.head = (this.head + this.k - 1) % this.k;
    this.ring[this.head] = x;
    this.held++;
    this.sum += x;
    return out;
  }

  pushRight(x) {
    let out = -1;
    if (this.held === this.k) out = this.popLeft();
    this.ring[(this.head + this.held) % this.k] = x;
    this.held++;
    this.sum += x;
    return out;
  }

  popLeft() {
    if (this.held === 0) return -1;
    const x = this.ring[this.head];
    this.head = (this.head + 1) % this.k;
    this.held--;
    this.sum -= x;
    return x;
  }

  popRight() {
    if (this.held === 0) return -1;
    const x = this.ring[(this.head + this.held - 1) % this.k];
    this.held--;
    this.sum -= x;
    return x;
  }

  total() {
    return this.sum;
  }
}

const board = new TokenBoard(Number(data[1]));
const out = [];
let at = 2;
for (let i = 0; i < Number(data[0]); i++) {
  const op = data[at++];
  if (op === "pushleft") out.push(board.pushLeft(Number(data[at++])));
  else if (op === "pushright") out.push(board.pushRight(Number(data[at++])));
  else if (op === "popleft") out.push(board.popLeft());
  else if (op === "popright") out.push(board.popRight());
  else out.push(board.total());
}
console.log(out.join("\n"));
