// Every vehicle has the method name(). It may also have
// board(people), load(kilos) or charge(units): these are its capabilities.
class Vehicle {
  name() {
    throw new Error("write name in your class");
  }
}

class Bus extends Vehicle {
  #name;
  #free;
  constructor(name, seats) {
    super();
    this.#name = name;
    this.#free = seats;
  }
  name() {
    return this.#name;
  }
  board(people) {
    const took = Math.min(people, this.#free);
    this.#free -= took;
    return took;
  }
}

class Truck extends Vehicle {
  #name;
  #room;
  constructor(name, kilos) {
    super();
    this.#name = name;
    this.#room = kilos;
  }
  name() {
    return this.#name;
  }
  load(kilos) {
    const took = Math.min(kilos, this.#room);
    this.#room -= took;
    return took;
  }
}

class Van extends Vehicle {
  static #perPlace = 20;
  #name;
  #places;
  #need;
  constructor(name, places, units) {
    super();
    this.#name = name;
    this.#places = places;
    this.#need = units;
  }
  name() {
    return this.#name;
  }
  board(people) {
    const took = Math.min(people, this.#places);
    this.#places -= took;
    return took;
  }
  load(kilos) {
    const took = Math.min(kilos, this.#places * Van.#perPlace);
    this.#places -= Math.ceil(took / Van.#perPlace);
    return took;
  }
  charge(units) {
    const took = Math.min(units, this.#need);
    this.#need -= took;
    return took;
  }
}

class Hub {
  #vehicles = new Map();
  arrive(vehicle) {
    if (this.#vehicles.has(vehicle.name())) return false;
    this.#vehicles.set(vehicle.name(), vehicle);
    return true;
  }
  leave(name) {
    return this.#vehicles.delete(name);
  }
  seatPeople(n) {
    return this.#share(n, "board");
  }
  loadGoods(n) {
    return this.#share(n, "load");
  }
  givePower(n) {
    return this.#share(n, "charge");
  }
  whoCan(what) {
    return this.#able(what).map((vehicle) => vehicle.name());
  }
  #able(what) {
    return [...this.#vehicles.values()].filter((vehicle) => typeof vehicle[what] === "function");
  }
  #share(left, what) {
    for (const vehicle of this.#able(what)) {
      if (left === 0) break;
      left -= vehicle[what](left);
    }
    return left;
  }
}

// ---- The program around your classes. ----
class Boat extends Vehicle {
  static asked = 0;
  constructor(label, seats, units) {
    super();
    this.label = label;
    this.free = seats;
    this.need = units;
  }
  name() {
    return this.label;
  }
  board(people) {
    Boat.asked++;
    const took = Math.floor(Math.min(people, this.free) / 2) * 2;
    this.free -= took;
    return took;
  }
  charge(units) {
    Boat.asked++;
    const took = Math.min(units, this.need);
    this.need -= took;
    return took;
  }
}

class Cycle extends Vehicle {
  constructor(label) {
    super();
    this.label = label;
  }
  name() {
    return this.label;
  }
}

const kinds = { bus: Bus, truck: Truck, van: Van, boat: Boat, cycle: Cycle };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const made = new Map();
let hub = new Hub();
for (const row of rows.slice(1)) {
  const [word, name, ...rest] = row.trim().split(" ");
  if (word in kinds) made.set(name, new kinds[word](name, ...rest.map(Number)));
  else if (word === "new") hub = new Hub();
  else if (word === "arrive") out.push(hub.arrive(made.get(name)) ? "in" : "already");
  else if (word === "leave") out.push(hub.leave(name) ? "left" : "absent");
  else if (word === "people") out.push(hub.seatPeople(Number(name)));
  else if (word === "goods") out.push(hub.loadGoods(Number(name)));
  else if (word === "power") out.push(hub.givePower(Number(name)));
  else if (word === "can") out.push(hub.whoCan(name).join(" ") || "-");
  else out.push(Boat.asked);
}
console.log(out.join("\n"));
