const data = require("fs").readFileSync(0, "utf8").split("\n");

// join(s, c), serve() -> student or -1, leave(s).
class TuckLine {
  constructor() {
    this.ahead = new Int32Array(100001);
    this.behind = new Int32Array(100001);
    this.group = new Int32Array(100001);
    this.tail = new Int32Array(100001);
    this.head = 0;
    this.last = 0;
  }
  join(s, c) {
    if (this.group[s]) return;
    const a = this.tail[c] || this.last;
    const b = a ? this.behind[a] : this.head;
    this.ahead[s] = a; this.behind[s] = b; this.group[s] = c;
    if (a) this.behind[a] = s; else this.head = s;
    if (b) this.ahead[b] = s; else this.last = s;
    this.tail[c] = s;
  }
  leave(s) {
    const c = this.group[s];
    if (!c) return;
    const a = this.ahead[s], b = this.behind[s];
    if (this.tail[c] === s) this.tail[c] = a && this.group[a] === c ? a : 0;
    if (a) this.behind[a] = b; else this.head = b;
    if (b) this.ahead[b] = a; else this.last = a;
    this.group[s] = 0;
  }
  serve() {
    const s = this.head;
    if (!s) return -1;
    this.leave(s);
    return s;
  }
}

const line = new TuckLine();
const out = [];
for (let i = 1; i <= Number(data[0]); i++) {
  const part = data[i].split(" ");
  if (part[0] === "J") line.join(Number(part[1]), Number(part[2]));
  else if (part[0] === "L") line.leave(Number(part[1]));
  else out.push(line.serve());
}
console.log(out.join("\n"));
