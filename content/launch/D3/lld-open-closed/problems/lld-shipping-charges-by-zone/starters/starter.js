class Zone {
  name() {
    throw new Error("write name in your class");
  }

  charge(grams) {
    throw new Error("write charge in your class");
  }
}

class CityZone extends Zone {
  constructor(name, flat) {
    super(); // TODO
  }

  name() {
    return "";
  }

  charge(grams) {
    return 0;
  }
}

class StateZone extends Zone {
  constructor(name, first, step) {
    super();
  }

  name() {
    return "";
  }

  charge(grams) {
    return 0;
  }
}

class ShippingDesk {
  addZone(zone) {
    return false; // there is no place for it yet
  }

  charge(name, grams) {
    if (name === "city") return grams <= 5000 ? 40 : 80;
    if (name === "state") return 60 + 25 * Math.floor((Math.max(grams, 500) - 1) / 500);
    return -1;
  }

  cheapest(grams) {
    return this.charge("city", grams) <= this.charge("state", grams) ? "city" : "state";
  }
}

// ---- The program around your classes. ----
class HillZone extends Zone {
  static rain = 0;
  constructor(name, rate) {
    super();
    this.label = name;
    this.rate = rate;
  }

  name() {
    return this.label;
  }

  charge(grams) {
    return this.rate * Math.ceil(grams / 1000) + HillZone.rain;
  }
}

const kinds = { city: CityZone, state: StateZone, hill: HillZone };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let desk = new ShippingDesk();
for (const row of rows.slice(1)) {
  const [command, a, b, c] = row.trim().split(" ");
  if (command === "new") desk = new ShippingDesk();
  else if (command === "rain") HillZone.rain = Number(a);
  else if (command === "charge") out.push(desk.charge(a, Number(b)));
  else if (command === "cheapest") out.push(desk.cheapest(Number(a)));
  else out.push(desk.addZone(new kinds[command](a, Number(b), Number(c))) ? "yes" : "no");
}

console.log(out.join("\n"));
