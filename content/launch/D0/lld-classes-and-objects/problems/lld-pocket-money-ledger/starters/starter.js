class Ledger {
  constructor(owner) {} // TODO
  owner() {
    return "";
  }

  earn(amount, note) {}
  spend(amount, note) {
    return false;
  }

  sendTo(other, amount) {
    return false;
  }

  balance() {
    return 0;
  }

  history() {
    return [];
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const ledgers = new Map();
const labels = new Map();
for (const row of rows.slice(1)) {
  const [command, id, a, b] = row.trim().split(" ");
  const ledger = ledgers.get(id);
  if (command === "open") ledgers.set(id, new Ledger(a));
  else if (command === "earn") ledger.earn(Number(a), b);
  else if (command === "spend") out.push(ledger.spend(Number(a), b) ? "ok" : "refused");
  else if (command === "send") out.push(ledger.sendTo(ledgers.get(a), Number(b)) ? "ok" : "refused");
  else if (command === "balance") out.push(ledger.balance());
  else if (command === "history") {
    const lines = ledger.history();
    out.push(lines.join(", ") || "-");
    lines.length = 0;
  } else if (command === "label") labels.set(ledger, a);
  else out.push(labels.has(ledger) ? labels.get(ledger) : "-");
}

console.log(out.join("\n"));
