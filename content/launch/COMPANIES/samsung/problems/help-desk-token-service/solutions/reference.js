const lines = require("fs").readFileSync(0, "utf8").split("\n");

class Desk {
  constructor() {
    this.live = new Map();
    this.heap = [];
    this.mine = new Map();
  }

  before(x, y) {
    return x[0] > y[0] || (x[0] === y[0] && x[1] < y[1]);
  }

  push(e) {
    const h = this.heap;
    let i = h.length;
    h.push(e);
    while (i > 0 && this.before(e, h[(i - 1) >> 1])) {
      h[i] = h[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    h[i] = e;
  }

  pop() {
    const h = this.heap, top = h[0], last = h.pop();
    if (!h.length) return top;
    let i = 0;
    while (2 * i + 1 < h.length) {
      let c = 2 * i + 1;
      if (c + 1 < h.length && this.before(h[c + 1], h[c])) c++;
      if (!this.before(h[c], last)) break;
      h[i] = h[c];
      i = c;
    }
    h[i] = last;
    return top;
  }

  run(words, stamp) {
    const kind = words[0];
    if (kind === "ADD") {
      const [token, owner, priority] = words.slice(1).map(Number);
      if (this.live.has(token)) return "DUPLICATE";
      this.live.set(token, { priority, stamp, born: stamp });
      if (!this.mine.has(owner)) this.mine.set(owner, []);
      this.mine.get(owner).push([token, stamp]);
      this.push([priority, stamp, token]);
      return "OK";
    }
    if (kind === "CANCEL") return this.live.delete(Number(words[1])) ? "OK" : "MISSING";
    if (kind === "BOOST") {
      const token = Number(words[1]), item = this.live.get(token);
      if (!item) return "MISSING";
      item.priority += Number(words[2]);
      item.stamp = stamp;
      this.push([item.priority, stamp, token]);
      return String(item.priority);
    }
    if (kind === "SERVE") {
      while (this.heap.length) {
        const [, when, token] = this.pop();
        const item = this.live.get(token);
        if (item && item.stamp === when) {
          this.live.delete(token);
          return String(token);
        }
      }
      return "EMPTY";
    }
    const owner = Number(words[1]);
    let removed = 0;
    for (const [token, born] of this.mine.get(owner) || []) {
      const item = this.live.get(token);
      if (item && item.born === born) {
        this.live.delete(token);
        removed++;
      }
    }
    this.mine.delete(owner);
    return String(removed);
  }
}

const desk = new Desk();
const out = [];
for (let i = 1; i <= Number(lines[0]); i++) out.push(desk.run(lines[i].trim().split(" "), i));
console.log(out.join("\n"));
