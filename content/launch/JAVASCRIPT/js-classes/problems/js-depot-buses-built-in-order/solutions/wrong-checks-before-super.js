class Vehicle {
  static #made = 0;
  constructor(name, log) {
    log("enter Vehicle");
    this.log = log;
    this.serial = ++Vehicle.#made;
    this.name = name;
    log(`Vehicle #${this.serial} ready: ${this.label()}`);
  }
  label() {
    return this.name;
  }
  start() {
    this.log("engine on");
  }
}

class Bus extends Vehicle {
  busFields = this.log("Bus fields");
  constructor(name, seats, log) {
    log("enter Bus");
    if (seats < 1) throw new Error("no seats");
    super(name, log);
    this.seats = seats;
    log(`Bus ready: ${this.label()}`);
  }
  label() {
    return `${super.label()} seats=${this.seats ?? "?"}`;
  }
  start() {
    super.start();
    this.log("doors closed");
  }
  grow(k) {
    this.seats += k;
  }
}

class SleeperBus extends Bus {
  sleeperFields = this.log("SleeperBus fields");
  constructor(name, seats, berths, log) {
    log("enter SleeperBus");
    super(name, seats, log);
    if (berths < 1) throw new Error("no berths");
    this.berths = berths;
    log(`SleeperBus ready: ${this.label()}`);
  }
  label() {
    return `${super.label()} berths=${this.berths ?? "?"}`;
  }
  start() {
    this.log("lights dimmed");
    super.start();
    this.log("curtains drawn");
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const out = [];
const log = (text) => {
  out.push(text);
};
const cars = [];
for (let i = 1; i <= q; i++) {
  const w = lines[i].split(" ");
  if (w[0] === "new") {
    try {
      if (w[1] === "V") cars.push(new Vehicle(w[2], log));
      else if (w[1] === "B") cars.push(new Bus(w[2], Number(w[3]), log));
      else cars.push(new SleeperBus(w[2], Number(w[3]), Number(w[4]), log));
    } catch (e) {
      log(`failed: ${e.message}`);
    }
    continue;
  }
  const car = cars[w[1] - 1];
  if (w[0] === "start") car.start();
  else if (w[0] === "tag") log(`#${car.serial} ${car.label()}`);
  else if (w[0] === "rename") car.name = w[2];
  else if (car instanceof Bus) car.grow(Number(w[2]));
  else log("no seats to grow");
}
console.log(out.join("\n"));
