const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class StockRegister {
  constructor() {
    this.qty = new Array(100001).fill(-1);
    this.held = 0;
    this.log = [];
    this.marks = [];
  }


  set(med, amount) {
    // TODO: your code here
  }

  remove(med) {
    // TODO: your code here
  }

  get(med) {
    return -1;
  }

  stocked() {
    return 0;
  }

  begin() {
    // TODO: your code here
  }

  rollback() {
    return 0;
  }

  commit() {
    return 0;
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
