const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// join(g): the next person, of group g, arrives. serve(): the person served, or -1.
class SlipLine {
  constructor(k) {
    this.k = k;
    this.person = 0;
    this.line = [];
    this.head = 0;
    this.newest = new Map();
  }

  join(g) {
    this.person++;
    let slip = this.newest.get(g);
    if (slip === undefined || slip.waiting.length === this.k || slip.next === slip.waiting.length) {
      slip = { waiting: [], next: 0 };
      this.newest.set(g, slip);
      this.line.push(slip);
    }
    slip.waiting.push(this.person);
  }

  serve() {
    if (this.head === this.line.length) return -1;
    const front = this.line[this.head];
    const who = front.waiting[front.next++];
    if (front.next === front.waiting.length) this.head++;
    return who;
  }
}

const q = Number(data[0]);
const counter = new SlipLine(Number(data[1]));
const out = [];
let at = 2;
for (let i = 0; i < q; i++) {
  if (data[at] === "J") {
    counter.join(Number(data[at + 1]));
    at += 2;
  } else {
    out.push(counter.serve());
    at += 1;
  }
}
if (out.length) console.log(out.join("\n"));
