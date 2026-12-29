class Engine {
  start() {
    throw new Error("write start in your class");
  }
  stop() {
    throw new Error("write stop in your class");
  }
  isRunning() {
    throw new Error("write isRunning in your class");
  }
  pull(km, gear) {
    throw new Error("write pull in your class");
  }
}

class PetrolEngine extends Engine {
  #perKm;
  #running = false;
  constructor(perKm) {
    super();
    this.#perKm = perKm;
  }
  start() {
    this.#running = true;
  }
  stop() {
    this.#running = false;
  }
  isRunning() {
    return this.#running;
  }
  pull(km, gear) {
    return km * this.#perKm * (gear === 1 ? 2 : 1);
  }
}

class Gearbox {
  #top;
  #gear = 0;
  constructor(top) {
    this.#top = top;
  }
  gear() {
    return this.#gear;
  }
  up() {
    if (this.#gear === this.#top) return false;
    this.#gear++;
    return true;
  }
  down() {
    if (this.#gear === 0) return false;
    this.#gear--;
    return true;
  }
  neutral() {
    this.#gear = 0;
  }
}

class Car {
  #engine;
  #gearbox;
  #fuel = 0;
  constructor(engine, top) {
    this.#engine = engine;
    this.#gearbox = new Gearbox(top);
  }
  start() {
    if (this.isRunning() || this.gear() !== 0) return false;
    this.#engine.start();
    return true;
  }
  stop() {
    if (!this.isRunning()) return false;
    this.#engine.stop();
    this.#gearbox.neutral();
    return true;
  }
  shiftUp() {
    return this.isRunning() && this.#gearbox.up();
  }
  shiftDown() {
    return this.#gearbox.down();
  }
  drive(km) {
    if (!this.isRunning() || this.gear() === 0) return 0;
    const used = this.#engine.pull(km, this.gear());
    this.#fuel += used;
    return used;
  }
  changeEngine(engine) {
    if (this.isRunning()) return false;
    this.#engine = engine;
    return true;
  }
  isRunning() {
    return this.#engine.isRunning();
  }
  gear() {
    return this.#gearbox.gear();
  }
  fuelUsed() {
    return this.#fuel;
  }
}

// ---- The program around your classes. ----
class BatteryEngine extends Engine {
  #full;
  #left = 0;
  constructor(km) {
    super();
    this.#full = km;
  }
  start() {
    this.#left = this.#full;
  }
  stop() {
    this.#left = 0;
  }
  isRunning() {
    return this.#left > 0;
  }
  pull(km, gear) {
    this.#left -= km;
    return km;
  }
}

class Watched extends Engine {
  #engine;
  calls = [0, 0, 0];
  constructor(kind, n) {
    super();
    this.#engine = kind === "petrol" ? new PetrolEngine(n) : new BatteryEngine(n);
  }
  start() {
    this.calls[0]++;
    this.#engine.start();
  }
  stop() {
    this.calls[1]++;
    this.#engine.stop();
  }
  isRunning() {
    return this.#engine.isRunning();
  }
  pull(km, gear) {
    this.calls[2]++;
    return this.#engine.pull(km, gear);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const cars = new Map();
const engines = new Map();
for (const row of rows.slice(1)) {
  const [name, c, a, b, d] = row.trim().split(" ");
  const car = cars.get(c);
  let done = false;
  if (name === "car") {
    engines.set(c, new Watched(a, Number(b)));
    cars.set(c, new Car(engines.get(c), Number(d)));
    continue;
  } else if (name === "drive") {
    out.push(car.drive(Number(a)));
    continue;
  } else if (name === "state") {
    out.push(`${car.isRunning() ? "on" : "off"} ${car.gear()} ${car.fuelUsed()}`);
    continue;
  } else if (name === "calls") {
    out.push(engines.get(c).calls.join(" "));
    continue;
  } else if (name === "swap") {
    const other = new Watched(a, Number(b));
    done = car.changeEngine(other);
    if (done) engines.set(c, other);
  } else if (name === "start") done = car.start();
  else if (name === "stop") done = car.stop();
  else if (name === "up") done = car.shiftUp();
  else done = car.shiftDown();
  out.push(done ? "yes" : "no");
}
console.log(out.join("\n"));
