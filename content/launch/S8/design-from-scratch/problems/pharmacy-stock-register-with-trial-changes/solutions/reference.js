const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class StockRegister {
  constructor() {
    this.qty = new Array(100001).fill(-1);
    this.held = 0;
    this.log = [];
    this.marks = [];
  }

  write(med, value) {
    this.held += (value >= 0) - (this.qty[med] >= 0);
    this.qty[med] = value;
  }

  set(med, amount) {
    if (this.marks.length) this.log.push([med, this.qty[med]]);
    this.write(med, amount);
  }

  remove(med) {
    if (this.marks.length) this.log.push([med, this.qty[med]]);
    this.write(med, -1);
  }

  get(med) {
    return this.qty[med];
  }

  stocked() {
    return this.held;
  }

  begin() {
    this.marks.push(this.log.length);
  }

  rollback() {
    if (!this.marks.length) return 0;
    const mark = this.marks.pop();
    while (this.log.length > mark) {
      const [med, old] = this.log.pop();
      this.write(med, old);
    }
    return 1;
  }

  commit() {
    if (!this.marks.length) return 0;
    this.marks.pop();
    if (!this.marks.length) this.log.length = 0;
    return 1;
  }
}

const reg = new StockRegister();
const out = [];
let at = 1;
for (let i = 0; i < Number(data[0]); i++) {
  const op = data[at++];
  if (op === "set") {
    const med = Number(data[at++]);
    reg.set(med, Number(data[at++]));
  } else if (op === "remove") reg.remove(Number(data[at++]));
  else if (op === "get") out.push(reg.get(Number(data[at++])));
  else if (op === "stocked") out.push(reg.stocked());
  else if (op === "begin") reg.begin();
  else if (op === "rollback") out.push(reg.rollback());
  else out.push(reg.commit());
}
console.log(out.join("\n"));
