const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class ScreenTrail {
  constructor(home) {
    this.pages = [home];
    this.at = 0;
  }
  visit(page) {
    if (page !== this.pages[this.at]) {
      this.pages.length = this.at + 1;
      this.pages.push(page);
      this.at++;
    }
    return this.pages[this.at];
  }
  back(steps) {
    this.at = Math.max(0, this.at - steps);
    return this.pages[this.at];
  }
  forward(steps) {
    this.at = Math.min(this.pages.length - 1, this.at + steps);
    return this.pages[this.at];
  }
}

const q = Number(data[0]);
const trail = new ScreenTrail(Number(data[1]));
const out = [];
for (let i = 0; i < q; i++) {
  const op = data[2 + 2 * i];
  const x = Number(data[3 + 2 * i]);
  out.push(op === "V" ? trail.visit(x) : op === "B" ? trail.back(x) : trail.forward(x));
}
console.log(out.join("\n"));
