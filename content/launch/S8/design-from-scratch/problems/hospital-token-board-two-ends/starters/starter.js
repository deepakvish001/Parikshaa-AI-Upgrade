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
    return -1;
  }

  pushRight(x) {
    return -1;
  }

  popLeft() {
    return -1;
  }

  popRight() {
    return -1;
  }

  total() {
    return 0;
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
