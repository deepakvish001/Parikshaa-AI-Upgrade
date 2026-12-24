const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class RiderBoard {
  constructor() {
    this.at = new Map(); // rider -> [total, change number]
    this.heap = [];
    this.turn = 0;
  }
  before(a, b) {
    return a[0] !== b[0] ? a[0] > b[0] : a[1] < b[1];
  }
  push(e) {
    const h = this.heap;
    let i = h.length;
    h.push(e);
    while (i && this.before(e, h[(i - 1) >> 1])) {
      h[i] = h[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    h[i] = e;
  }
  pop() {
    const h = this.heap;
    const last = h.pop();
    if (!h.length) return;
    let i = 0;
    for (;;) {
      let c = 2 * i + 1;
      if (c >= h.length) break;
      if (c + 1 < h.length && this.before(h[c + 1], h[c])) c++;
      if (!this.before(h[c], last)) break;
      h[i] = h[c];
      i = c;
    }
    h[i] = last;
  }
  leader() {
    const h = this.heap;
    while (h.length) {
      const now = this.at.get(h[0][2]);
      if (now && now[1] === h[0][1]) return h[0][2];
      this.pop();
    }
    return 0;
  }
  add(rider, points) {
    const total = (this.at.has(rider) ? this.at.get(rider)[0] : 0) + points;
    this.at.set(rider, [total, ++this.turn]);
    this.push([total, this.turn, rider]);
    return this.leader();
  }
  leave(rider) {
    this.at.delete(rider);
    return this.leader();
  }
}

let i = 0;
let q = Number(data[i++]);
const board = new RiderBoard();
const out = [];
while (q--) {
  const op = data[i++];
  const rider = Number(data[i++]);
  out.push(op === "A" ? board.add(rider, Number(data[i++])) : board.leave(rider));
}
console.log(out.join("\n"));
