class ChangeMaker {
  // coins is a Map from value to number of coins
  pick(amount, coins) {
    throw new Error("write pick in your class");
  }
}

class LargestFirst extends ChangeMaker {
  pick(amount, coins) {
    return []; // TODO
  }
}

class SnackMachine {
  constructor(changeMaker) {}
  openService() {
    return false;
  }

  closeService() {
    return false;
  }

  load(slot, price, count) {
    return false;
  }

  addCoins(value, count) {
    return false;
  }

  insert(value) {
    return false;
  }

  credit() {
    return 0;
  }

  buy(slot) {
    return "";
  }

  cancel() {
    return 0;
  }

  takeTray() {
    return [];
  }

  cash() {
    return 0;
  }
}

// ---- The program around your classes. ----
class SmallestFirst extends ChangeMaker {
  pick(amount, coins) {
    const picked = [];
    for (const value of [...coins.keys()].sort((a, b) => a - b)) {
      while (coins.get(value) > 0 && value <= amount) {
        coins.set(value, coins.get(value) - 1);
        amount -= value;
        picked.push(value);
      }
    }

    return amount === 0 ? picked : [];
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const machines = new Map();
const word = (b) => (b ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, m, a, b, c] = row.trim().split(" ");
  if (name === "new") {
    machines.set(m, new SnackMachine(a === "largest" ? new LargestFirst() : new SmallestFirst()));
    continue;
  }

  const machine = machines.get(m);
  if (name === "open") out.push(word(machine.openService()));
  else if (name === "close") out.push(word(machine.closeService()));
  else if (name === "load") out.push(word(machine.load(a, Number(b), Number(c))));
  else if (name === "coins") out.push(word(machine.addCoins(Number(a), Number(b))));
  else if (name === "insert") out.push(word(machine.insert(Number(a))));
  else if (name === "buy") out.push(machine.buy(a));
  else if (name === "cancel") out.push(machine.cancel());
  else if (name === "take") out.push(machine.takeTray().join(" ") || "-");
  else out.push(name === "credit" ? machine.credit() : machine.cash());
}

console.log(out.join("\n"));
