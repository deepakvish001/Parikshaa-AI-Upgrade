class Zone {
  name() {
    throw new Error("write name in your class");
  }
  charge(grams) {
    throw new Error("write charge in your class");
  }
}

class CityZone extends Zone {
  #name;
  #flat;
  constructor(name, flat) {
    super();
    this.#name = name;
    this.#flat = flat;
  }
  name() {
    return this.#name;
  }
  charge(grams) {
    return grams <= 5000 ? this.#flat : 2 * this.#flat;
  }
}

class StateZone extends Zone {
  #name;
  #first;
  #step;
  constructor(name, first, step) {
    super();
    this.#name = name;
    this.#first = first;
    this.#step = step;
  }
  name() {
    return this.#name;
  }
  charge(grams) {
    return this.#first + this.#step * Math.floor((Math.max(grams, 500) - 1) / 500);
  }
}

class ShippingDesk {
  #zones = new Map(); // name -> zone, in the order of adding
  addZone(zone) {
    if (this.#zones.has(zone.name())) return false;
    this.#zones.set(zone.name(), zone);
    return true;
  }
  charge(name, grams) {
    const zone = this.#zones.get(name);
    return zone ? zone.charge(grams) : -1;
  }
  cheapest(grams) {
    let best = "none";
    let least = Infinity;
    for (const zone of this.#zones.values()) {
      const price = zone.charge(grams);
      if (price < least) {
        least = price;
        best = zone.name();
      }
    }
    return best;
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
