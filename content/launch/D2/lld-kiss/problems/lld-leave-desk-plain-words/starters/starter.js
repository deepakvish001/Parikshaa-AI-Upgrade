class LeaveDesk {
  #b;
  constructor(balance) {
    this.#b = balance;
  }

  ask(kind, days, notice) {
    const k = "cse".indexOf(kind[0]) << 2;
    const m = (days > this.#b) | ((notice < ((0x702 >> k) & 15)) << 1) | ((days > 3) << 2);
    this.#b -= days & -!m;
    return m & 3 ? "no" : ["approved", "manager"][m >> 2];
  }

  settle(agreed) {
    return "none"; // TODO
  }

  left() {
    return 0;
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
