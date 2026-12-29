// Every vehicle has the method name(). It may also have
// board(people), load(kilos) or charge(units): these are its capabilities.
class Vehicle {
  name() {
    throw new Error("write name in your class");
  }
}

class Bus extends Vehicle {
  constructor(name, seats) {
    super(); // TODO
  }

  name() {
    return "";
  }

  board(people) {
    return 0;
  }
}

class Truck extends Vehicle {
  constructor(name, kilos) {
    super();
  }

  name() {
    return "";
  }

  load(kilos) {
    return 0;
  }
}

class Van extends Vehicle {
  constructor(name, places, units) {
    super();
  }

  name() {
    return "";
  }

  board(people) {
    return 0;
  }

  load(kilos) {
    return 0;
  }

  charge(units) {
    return 0;
  }
}

class Hub {
  arrive(vehicle) {
    return false;
  }

  leave(name) {
    return false;
  }

  seatPeople(n) {
    return n;
  }

  loadGoods(n) {
    return n;
  }

  givePower(n) {
    return n;
  }

  whoCan(what) {
    return [];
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
