const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class FineBook {
  constructor() {
    this.bits = 3;
    this.held = 0;
    this.buckets = Array.from({ length: 8 }, () => []);
  }

  chain(code) {
    return this.buckets[Math.imul(code, -1640531535) >>> (32 - this.bits)];
  }

  grow() {
    const pairs = this.buckets.flat();
    this.bits++;
    this.buckets = Array.from({ length: 1 << this.bits }, () => []);
    for (const p of pairs) this.chain(p[0]).push(p);
  }

  put(code, fine) {
    const c = this.chain(code);
    for (const p of c)
      if (p[0] === code) {
        const old = p[1];
        p[1] = fine;
        return old;
      }
    c.push([code, fine]);
    this.held++;
    if (this.held * 4 > this.buckets.length * 3) this.grow();
    return -1;
  }

  get(code) {
    for (const p of this.chain(code)) if (p[0] === code) return p[1];
    return -1;
  }

  remove(code) {
    const c = this.chain(code);
    for (let i = 0; i < c.length; i++)
      if (c[i][0] === code) {
        const old = c[i][1];
        c[i] = c[c.length - 1];
        c.pop();
        this.held--;
        return old;
      }
    return -1;
  }
}

const book = new FineBook();
const out = [];
let at = 1;
for (let i = 0; i < Number(data[0]); i++) {
  const op = data[at++];
  const code = Number(data[at++]);
  if (op === "put") out.push(book.put(code, Number(data[at++])));
  else if (op === "get") out.push(book.get(code));
  else out.push(book.remove(code));
}
console.log(out.join("\n"));
