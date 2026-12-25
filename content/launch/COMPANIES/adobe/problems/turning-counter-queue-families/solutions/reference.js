const data = require("fs").readFileSync(0, "utf8").split("\n");

class TicketLine {
  constructor() {
    this.groups = new Array(200005);
    this.lo = 100002;
    this.hi = 100002;
    this.people = 0;
    this.turned = false;
  }

  join(name, k) {
    const back = this.turned ? this.lo : this.hi - 1;
    if (this.lo < this.hi && this.groups[back].name === name) this.groups[back].count += k;
    else this.groups[this.turned ? --this.lo : this.hi++] = { name, count: k };
    this.people += k;
    return this.people;
  }

  serve(k) {
    if (k > this.people) return "";
    this.people -= k;
    let last = "";
    while (k > 0) {
      const g = this.groups[this.turned ? this.hi - 1 : this.lo];
      last = g.name;
      const take = Math.min(k, g.count);
      k -= take;
      g.count -= take;
      if (g.count === 0) {
        if (this.turned) this.hi--;
        else this.lo++;
      }
    }
    return last;
  }

  quit(k) {
    if (k > this.people) return -1;
    this.people -= k;
    while (k > 0) {
      const g = this.groups[this.turned ? this.lo : this.hi - 1];
      const take = Math.min(k, g.count);
      k -= take;
      g.count -= take;
      if (g.count === 0) {
        if (this.turned) this.lo++;
        else this.hi--;
      }
    }
    return this.people;
  }

  turn() {
    this.turned = !this.turned;
    if (this.lo === this.hi) return "EMPTY";
    return this.groups[this.turned ? this.hi - 1 : this.lo].name;
  }

  front() {
    if (this.lo === this.hi) return "EMPTY";
    const g = this.groups[this.turned ? this.hi - 1 : this.lo];
    return `${g.name} ${g.count}`;
  }
}

const line = new TicketLine();
const out = [];
for (let i = 1; i <= Number(data[0]); i++) {
  const parts = data[i].trim().split(/\s+/);
  if (parts[0] === "JOIN") out.push(String(line.join(parts[1], Number(parts[2]))));
  else if (parts[0] === "SERVE") out.push(line.serve(Number(parts[1])) || "NOT ENOUGH");
  else if (parts[0] === "QUIT") {
    const left = line.quit(Number(parts[1]));
    out.push(left < 0 ? "NOT ENOUGH" : String(left));
  } else if (parts[0] === "TURN") out.push(line.turn());
  else out.push(line.front());
}
console.log(out.join("\n"));
