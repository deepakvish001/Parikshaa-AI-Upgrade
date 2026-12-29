const NOTICE = { casual: 2, sick: 0, earned: 7, study: 20 };
const LONGEST_WITHOUT_MANAGER = 3;

class LeaveDesk {
  #left;
  #waiting = [];
  constructor(balance) {
    this.#left = balance;
  }
  ask(kind, days, notice) {
    if (days > this.#left) return "balance";
    if (notice < NOTICE[kind]) return "notice";
    if (days > LONGEST_WITHOUT_MANAGER) {
      this.#waiting.push(days);
      return "manager";
    }
    this.#left -= days;
    return "approved";
  }
  settle(agreed) {
    if (this.#waiting.length === 0) return "none";
    const days = this.#waiting.shift();
    if (!agreed) return "refused";
    if (days > this.#left) return "balance";
    this.#left -= days;
    return "approved";
  }
  left() {
    return this.#left;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const desks = new Map();
const out = [];
for (const row of rows.slice(1)) {
  const [command, name, ...a] = row.trim().split(" ");
  if (command === "person") desks.set(name, new LeaveDesk(Number(a[0])));
  else if (command === "ask") out.push(desks.get(name).ask(a[0], Number(a[1]), Number(a[2])));
  else if (command === "settle") out.push(desks.get(name).settle(a[0] === "yes"));
  else out.push(desks.get(name).left());
}
console.log(out.join("\n"));
