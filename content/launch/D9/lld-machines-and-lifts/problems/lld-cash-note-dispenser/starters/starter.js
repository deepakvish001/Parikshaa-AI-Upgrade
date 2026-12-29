class Feeder {
  push(value, count) {
    throw new Error("write push in your class");
  }

  present() {
    throw new Error("write present in your class");
  }

  pullBack() {
    throw new Error("write pullBack in your class");
  }
}

class CashMachine {
  constructor(feeder, room, perSlip, perDay) {} // TODO
  load(value, count) {
    return 0;
  }

  withdraw(card, amount) {
    return "";
  }

  notesLeft(value) {
    return 0;
  }

  total() {
    return 0;
  }

  leftToday(card) {
    return 0;
  }

  newDay() {}
}

// ---- The program around your classes. ----
class NotingFeeder extends Feeder {
  jams = new Set();
  calls = [];
  push(value, count) {
    const good = !this.jams.has(value);
    this.calls.push(`${value}x${count}${good ? "" : "!"}`);
    return good;
  }

  present() {
    this.calls.push("open");
  }

  pullBack() {
    this.calls.push("back");
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let feeder = null;
let machine = null;
for (const row of rows.slice(1)) {
  const [name, x, y, z] = row.trim().split(" ");
  if (name === "new") {
    feeder = new NotingFeeder();
    machine = new CashMachine(feeder, Number(x), Number(y), Number(z));
  } else if (name === "load") out.push(machine.load(Number(x), Number(y)));
  else if (name === "take") {
    feeder.calls = [];
    const word = machine.withdraw(x, Number(y));
    out.push([word, ...feeder.calls].join(" "));
  } else if (name === "jam") feeder.jams.add(Number(x));
  else if (name === "fix") feeder.jams.delete(Number(x));
  else if (name === "notes") out.push(machine.notesLeft(Number(x)));
  else if (name === "total") out.push(machine.total());
  else if (name === "left") out.push(machine.leftToday(x));
  else machine.newDay();
}

console.log(out.join("\n"));
