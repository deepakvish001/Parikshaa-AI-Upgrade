// A class with a static field: the total is shared by every Counter and updated in inc().
class Counter {
  static total = 0;
  constructor() {
    this.sold = 0;
  }
  inc() {
    this.sold++;
    Counter.total++;
  }
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const k = Number(data[0]);
const q = Number(data[1]);
const counters = Array.from({ length: k + 1 }, () => new Counter());
const out = [];
let pos = 2;
for (let j = 0; j < q; j++) {
  const op = data[pos++];
  if (op === "total") out.push(Counter.total);
  else {
    const i = Number(data[pos++]);
    if (op === "inc") counters[i].inc();
    else out.push(counters[i].sold);
  }
}
process.stdout.write(out.join("\n") + "\n");
