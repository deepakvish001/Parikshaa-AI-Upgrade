const SIZES = ["bike", "car", "truck"];

class FeeRule {
  fee(size, minutes) {
    throw new Error("write fee in your class");
  }
}

class HourlyFee extends FeeRule {
  #freeMinutes;
  #rates;
  constructor(freeMinutes, rates) {
    super();
    this.#freeMinutes = freeMinutes;
    this.#rates = new Map(rates);
  }
  fee(size, minutes) {
    return minutes <= this.#freeMinutes ? 0 : this.#rates.get(size) * Math.ceil(minutes / 60);
  }
}

class CarPark {
  #rule;
  #last = 0;
  #levels = [];
  #tickets = new Map();
  #byPlate = new Map();
  constructor(feeRule) {
    this.#rule = feeRule;
  }
  addLevel(bikes, cars, trucks) {
    const number = this.#levels.length + 1;
    this.#levels.push({ number, open: true, free: { bike: bikes, car: cars, truck: trucks } });
    return number;
  }
  closeLevel(level) {
    return this.#setOpen(level, false);
  }
  openLevel(level) {
    return this.#setOpen(level, true);
  }
  #setOpen(number, open) {
    const level = this.#levels[number - 1];
    if (!level || level.open === open) return false;
    level.open = open;
    return true;
  }
  setFeeRule(rule) {
    this.#rule = rule;
  }
  park(plate, size, minute) {
    if (this.#byPlate.has(plate)) return 0;
    for (const spot of SIZES.slice(SIZES.indexOf(size))) {
      const level = this.#levels.find((l) => l.open && l.free[spot] > 0);
      if (!level) continue;
      level.free[spot]--;
      const ticket = { plate, size, level, spot, minute, rule: this.#rule };
      this.#tickets.set(++this.#last, ticket);
      this.#byPlate.set(plate, ticket);
      return this.#last;
    }
    return 0;
  }
  leave(number, minute) {
    const t = this.#tickets.get(number);
    if (!t) return -1;
    this.#tickets.delete(number);
    this.#byPlate.delete(t.plate);
    t.level.free[t.spot]++;
    return t.rule.fee(t.size, minute - t.minute);
  }
  where(plate) {
    const t = this.#byPlate.get(plate);
    return t ? `${t.level.number} ${t.spot}` : "none";
  }
  free(size) {
    return this.#levels.reduce((sum, l) => sum + (l.open ? l.free[size] : 0), 0);
  }
}

// ---- The program around your classes. ----
class FlatFee extends FeeRule {
  constructor(amount) {
    super();
    this.amount = amount;
  }
  fee(size, minutes) {
    return this.amount;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const rates = new Map([["bike", 10], ["car", 20], ["truck", 50]]);
const parks = new Map();
let cp = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  const n = a.map(Number);
  if (name === "at") {
    if (!parks.has(a[0])) parks.set(a[0], new CarPark(new HourlyFee(0, rates)));
    cp = parks.get(a[0]);
  } else if (name === "rates") SIZES.forEach((size, i) => rates.set(size, n[i]));
  else if (name === "hourly") cp.setFeeRule(new HourlyFee(n[0], rates));
  else if (name === "flat") cp.setFeeRule(new FlatFee(n[0]));
  else if (name === "level") out.push(cp.addLevel(n[0], n[1], n[2]));
  else if (name === "close") out.push(cp.closeLevel(n[0]) ? "yes" : "no");
  else if (name === "open") out.push(cp.openLevel(n[0]) ? "yes" : "no");
  else if (name === "park") out.push(cp.park(a[0], a[1], n[2]));
  else if (name === "leave") out.push(cp.leave(n[0], n[1]));
  else if (name === "where") out.push(cp.where(a[0]));
  else out.push(cp.free(a[0]));
}
console.log(out.join("\n"));
