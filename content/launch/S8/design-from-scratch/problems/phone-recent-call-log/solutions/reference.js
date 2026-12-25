const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class CallLog {
  constructor(k) {
    this.k = k;
    this.start = 0;
    this.held = 0;
    this.items = new Array(k).fill(0);
  }

  add(number) {
    this.items[(this.start + this.held) % this.k] = number;
    if (this.held < this.k) this.held++;
    else this.start = (this.start + 1) % this.k;
  }

  at(i) {
    if (i > this.held) return -1;
    return this.items[(this.start + this.held - i) % this.k];
  }

  drop() {
    if (this.held === 0) return -1;
    const number = this.items[this.start];
    this.start = (this.start + 1) % this.k;
    this.held--;
    return number;
  }
}

const log = new CallLog(Number(data[1]));
const out = [];
let at = 2;
for (let i = 0; i < Number(data[0]); i++) {
  const op = data[at++];
  if (op === "add") log.add(Number(data[at++]));
  else if (op === "at") out.push(log.at(Number(data[at++])));
  else out.push(log.drop());
}
console.log(out.join("\n"));
