class LiftView {
  constructor(id, floor, stops) {
    this.id = id;
    this.floor = floor;
    this.stops = stops;
  }
}

class Dispatcher {
  choose(floor, views) {
    throw new Error("write choose in your class");
  }
}

class NearestLift extends Dispatcher {
  choose(floor, views) {
    const far = (v) => Math.abs(v.floor - floor);
    return [...views].sort((a, b) => far(a) - far(b) || a.id - b.id)[0].id;
  }
}

class LeastBusy extends Dispatcher {
  choose(floor, views) {
    const far = (v) => Math.abs(v.floor - floor);
    return [...views].sort((a, b) => a.stops.length - b.stops.length || far(a) - far(b) || a.id - b.id)[0].id;
  }
}

class Car {
  #floor = 0;
  #stops = [];
  constructor(id) {
    this.id = id;
    this.inService = true;
  }
  goesTo(floor) {
    return this.#stops.includes(floor);
  }
  add(floor) {
    this.#stops.push(floor);
  }
  view() {
    return new LiftView(this.id, this.#floor, [...this.#stops]);
  }
  leave() {
    this.inService = false;
    return this.#stops.splice(0);
  }
  tick() {
    if (this.#stops.length === 0) return false;
    const goal = this.#stops[0];
    this.#floor += Math.sign(goal - this.#floor);
    if (this.#floor !== goal) return false;
    this.#stops.shift();
    return true;
  }
}

class LiftBank {
  #cars;
  #top;
  #dispatcher;
  constructor(count, top, dispatcher) {
    this.#cars = Array.from({ length: count }, (_, i) => new Car(i + 1));
    this.#top = top;
    this.#dispatcher = dispatcher;
  }
  setDispatcher(dispatcher) {
    this.#dispatcher = dispatcher;
  }
  call(floor) {
    if (floor < 0 || floor > this.#top) return 0;
    const coming = this.#cars.find((car) => car.goesTo(floor));
    if (coming) return coming.id;
    const views = this.views();
    if (views.length === 0) return 0;
    const car = this.#inService(this.#dispatcher.choose(floor, views));
    if (!car) return 0;
    car.add(floor);
    return car.id;
  }
  tick() {
    return this.#cars.filter((car) => car.tick()).map((car) => car.id);
  }
  takeOut(id) {
    const car = this.#inService(id);
    return car ? car.leave().map((floor) => this.call(floor)) : [];
  }
  putBack(id) {
    const car = this.#cars[id - 1];
    if (!car || car.inService) return false;
    car.inService = true;
    return true;
  }
  views() {
    return this.#cars.filter((car) => car.inService).map((car) => car.view());
  }
  #inService(id) {
    return this.#cars.find((car) => car.id === id && car.inService);
  }
}

// ---- The program around your classes. ----
class Turns extends Dispatcher {
  last = 0;
  choose(floor, views) {
    this.last = (views.find((v) => v.id > this.last) ?? views[0]).id;
    return this.last;
  }
}

class Last extends Dispatcher {
  choose(floor, views) {
    const id = views[views.length - 1].id;
    for (const v of views) v.stops.length = 0;
    views.length = 0;
    return id;
  }
}

class Fixed extends Dispatcher {
  constructor(id) {
    super();
    this.id = id;
  }
  choose(floor, views) {
    return this.id;
  }
}

const rules = { nearest: NearestLift, busy: LeastBusy, turns: Turns, last: Last, fixed: Fixed };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let bank = null;
for (const row of rows.slice(1)) {
  const [name, x, y] = row.trim().split(" ");
  const a = Number(x);
  if (name === "bank") bank = new LiftBank(a, Number(y), new NearestLift());
  else if (name === "rule") bank.setDispatcher(new rules[x](Number(y)));
  else if (name === "call") out.push(bank.call(a));
  else if (name === "tick") {
    const done = [];
    for (let k = a; k > 0; k--) done.push(...bank.tick());
    out.push(done.join(" ") || "-");
  } else if (name === "out") out.push(bank.takeOut(a).join(" ") || "-");
  else if (name === "back") out.push(bank.putBack(a) ? "yes" : "no");
  else {
    const views = bank.views();
    out.push(views.map((v) => `${v.id}@${v.floor}:${v.stops.join(",") || "-"}`).join(" ") || "-");
    for (const v of views) v.stops.length = 0;
    views.length = 0;
  }
}
console.log(out.join("\n"));
