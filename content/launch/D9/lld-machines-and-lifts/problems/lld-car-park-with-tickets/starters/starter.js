const SIZES = ["bike", "car", "truck"];

class FeeRule {
  fee(size, minutes) {
    throw new Error("write fee in your class");
  }
}

class HourlyFee extends FeeRule {
  // rates is a Map from size to rupees
  constructor(freeMinutes, rates) {
    super(); // TODO
  }

  fee(size, minutes) {
    return 0;
  }
}

class CarPark {
  constructor(feeRule) {}
  addLevel(bikes, cars, trucks) {
    return 0;
  }

  closeLevel(level) {
    return false;
  }

  openLevel(level) {
    return false;
  }

  setFeeRule(rule) {}
  park(plate, size, minute) {
    return 0;
  }

  leave(ticket, minute) {
    return 0;
  }

  where(plate) {
    return "";
  }

  free(size) {
    return 0;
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
