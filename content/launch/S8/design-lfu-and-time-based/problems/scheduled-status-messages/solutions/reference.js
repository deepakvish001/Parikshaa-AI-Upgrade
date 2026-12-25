const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class StatusPlan {
  // For each person, sorted blocks of [time, status] pairs, each block short enough to shift cheaply.
  constructor() {
    this.plan = new Map();
  }
  locate(person, time) {
    let blocks = this.plan.get(person);
    if (!blocks) this.plan.set(person, (blocks = [[]]));
    let lo = 0;
    let hi = blocks.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (blocks[mid].length && blocks[mid][0][0] <= time) lo = mid;
      else hi = mid - 1;
    }
    const block = blocks[lo];
    let a = 0;
    let b = block.length;
    while (a < b) {
      const mid = (a + b) >> 1;
      if (block[mid][0] <= time) a = mid + 1;
      else b = mid;
    }
    return [blocks, lo, block, a];
  }
  schedule(person, time, status) {
    const [blocks, i, block, at] = this.locate(person, time);
    if (at && block[at - 1][0] === time) {
      block[at - 1][1] = status;
      return 1;
    }
    block.splice(at, 0, [time, status]);
    if (block.length > 400) blocks.splice(i, 1, block.slice(0, 200), block.slice(200));
    return 0;
  }
  cancel(person, time) {
    const [blocks, i, block, at] = this.locate(person, time);
    if (!at || block[at - 1][0] !== time) return 0;
    block.splice(at - 1, 1);
    if (!block.length && blocks.length > 1) blocks.splice(i, 1);
    return 1;
  }
  statusAt(person, time) {
    const [, , block, at] = this.locate(person, time);
    return at ? block[at - 1][1] : 0;
  }
}

let at = 0;
const plan = new StatusPlan();
let q = Number(data[at++]);
const out = [];
while (q--) {
  const op = data[at++];
  const person = Number(data[at++]);
  const time = Number(data[at++]);
  if (op === "S") out.push(plan.schedule(person, time, Number(data[at++])));
  else out.push(op === "C" ? plan.cancel(person, time) : plan.statusAt(person, time));
}
console.log(out.join("\n"));
