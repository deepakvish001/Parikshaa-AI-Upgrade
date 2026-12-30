class Ledger {
  constructor(disk) {
    this.disk = disk;
    this.done = new Set();
    this.sums = new Map();
    for (const [id, entries] of disk.lines()) this.note(id, entries);
  }

  /** Bring the copy in memory up to date with one saved line. */
  note(id, entries) {
    this.done.add(id);
    for (const [name, amount] of entries) this.sums.set(name, this.balance(name) + amount);
  }

  transfer(id, giver, taker, amount) {
    if (this.done.has(id)) return "ok";
    if (giver !== "bank" && this.balance(giver) < amount) return "short";
    const entries = [[giver, -amount], [taker, amount]];
    this.disk.append(id, entries);
    this.note(id, entries);
    return "ok";
  }

  balance(name) {
    return this.sums.get(name) ?? 0;
  }
}

// ---- The program around your class. ----
class Crash extends Error {}

class Disk {
  constructor() {
    this.saved = [];
    this.plan = "";
  }

  lines() {
    return structuredClone(this.saved);
  }

  append(id, entries) {
    const { plan } = this;
    this.plan = "";
    if (plan !== "before") this.saved.push(structuredClone([id, entries]));
    if (plan) throw new Crash();
  }
}

function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const disk = new Disk();
  let ledger = new Ledger(disk);
  let plan = "";
  const out = [];
  for (const line of lines) {
    const [kind, ...w] = line.split(" ");
    if (kind === "crash") {
      plan = w[0];
    } else if (kind === "balance") {
      out.push(`${w[0]} ${ledger.balance(w[0])}`);
    } else {
      [disk.plan, plan] = [plan, ""];
      const [id, giver, taker, amount] = w;
      try {
        out.push(ledger.transfer(id, giver, taker, Number(amount)));
      } catch (e) {
        if (!(e instanceof Crash)) throw e;
        out.push("crash");
        ledger = new Ledger(disk);
      }
      disk.plan = "";
    }
  }
  const amounts = disk.lines().flatMap(([, entries]) => entries.map(([, amount]) => amount));
  console.log([...out, `entries ${amounts.length} sum ${amounts.reduce((a, b) => a + b, 0)}`].join("\n"));
}

main();
