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

class Cassette {
  #room;
  notes = 0;
  blocked = false;
  constructor(room) {
    this.#room = room;
  }
  load(count) {
    const taken = Math.min(count, this.#room - this.notes);
    this.notes += taken;
    this.blocked = false;
    return taken;
  }
}

class CashMachine {
  #feeder;
  #room;
  #perSlip;
  #perDay;
  #cassettes = new Map(); // value -> cassette
  #today = new Map(); // card -> rupees paid today

  constructor(feeder, room, perSlip, perDay) {
    this.#feeder = feeder;
    this.#room = room;
    this.#perSlip = perSlip;
    this.#perDay = perDay;
  }
  load(value, count) {
    if (!this.#cassettes.has(value)) this.#cassettes.set(value, new Cassette(this.#room));
    return this.#cassettes.get(value).load(count);
  }
  withdraw(card, amount) {
    if (amount > this.#perSlip) return "over-slip";
    if (amount > this.leftToday(card)) return "over-day";
    const plan = this.#plan(amount);
    if (plan === null) return "no-notes";
    if (!this.#handOut(plan)) return "jam";
    for (const [value, count] of plan) this.#cassettes.get(value).notes -= count;
    this.#today.set(card, (this.#today.get(card) ?? 0) + amount);
    return "paid";
  }
  notesLeft(value) {
    return this.#cassettes.get(value)?.notes ?? 0;
  }
  total() {
    let sum = 0;
    for (const [value, cassette] of this.#cassettes) sum += value * cassette.notes;
    return sum;
  }
  leftToday(card) {
    return this.#perDay - (this.#today.get(card) ?? 0);
  }
  newDay() {
    this.#today.clear();
  }
  // Pairs [value, count], largest value first, or null. Changes nothing.
  #plan(amount) {
    const usable = [...this.#cassettes].filter(([, c]) => !c.blocked).sort((a, b) => b[0] - a[0]);
    const hopeless = new Set();
    const pay = (i, rest) => {
      if (rest === 0) return [];
      if (i === usable.length || hopeless.has(rest * 8 + i)) return null;
      const [value, cassette] = usable[i];
      for (let count = Math.min(cassette.notes, Math.floor(rest / value)); count >= 0; count--) {
        const others = pay(i + 1, rest - count * value);
        if (others !== null) return count > 0 ? [[value, count], ...others] : others;
      }
      hopeless.add(rest * 8 + i);
      return null;
    };
    return pay(0, amount);
  }
  #handOut(plan) {
    for (const [value, count] of plan) {
      if (!this.#feeder.push(value, count)) {
        this.#cassettes.get(value).blocked = true;
        this.#feeder.pullBack();
        return false;
      }
    }
    this.#feeder.present();
    return true;
  }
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
