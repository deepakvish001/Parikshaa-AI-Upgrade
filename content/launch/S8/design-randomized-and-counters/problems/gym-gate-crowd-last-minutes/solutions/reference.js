const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class GymGate {
  constructor(window) {
    this.window = window;
    this.groups = [];
    this.head = 0;
    this.total = 0;
  }
  enter(t, people) {
    this.groups.push([t, people]);
    this.total += people;
  }
  recent(t) {
    while (this.head < this.groups.length && this.groups[this.head][0] <= t - this.window) {
      this.total -= this.groups[this.head++][1];
    }
    return this.total;
  }
}

let at = 0;
const gate = new GymGate(Number(data[at++]));
let q = Number(data[at++]);
const out = [];
while (q--) {
  const kind = data[at++];
  const t = Number(data[at++]);
  if (kind === "E") gate.enter(t, Number(data[at++]));
  else out.push(gate.recent(t));
}
console.log(out.join("\n"));
