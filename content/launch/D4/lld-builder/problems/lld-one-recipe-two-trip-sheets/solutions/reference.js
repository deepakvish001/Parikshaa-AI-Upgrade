class Stop {
  constructor(city, km, nights) {
    this.city = city;
    this.km = km;
    this.nights = nights;
  }
}

class TripBuilder {
  travel(from, to, km) {
    throw new Error("write travel in your class");
  }
  stay(city, nights) {
    throw new Error("write stay in your class");
  }
  meal(place) {
    throw new Error("write meal in your class");
  }
}

const LONG_RIDE = 300;

class TripDirector {
  #home;
  constructor(home) {
    this.#home = home;
  }
  plan(stops, backKm, builder) {
    if (stops.length === 0) return;
    let here = this.#home;
    for (const { city, km, nights } of stops) {
      this.#ride(here, city, km, builder);
      if (nights > 0) builder.stay(city, nights);
      else builder.meal(city);
      here = city;
    }
    this.#ride(here, this.#home, backKm, builder);
  }
  #ride(from, to, km, builder) {
    builder.travel(from, to, km);
    if (km > LONG_RIDE) builder.meal("highway");
  }
}

class TextPlanBuilder extends TripBuilder {
  #day = 1;
  #lines = [];
  travel(from, to, km) {
    this.#lines.push(`day ${this.#day} ride ${from} ${to} ${km}`);
  }
  stay(city, nights) {
    this.#lines.push(`day ${this.#day} stay ${city} ${nights}`);
    this.#day += nights;
  }
  meal(place) {
    this.#lines.push(`day ${this.#day} meal ${place}`);
  }
  lines() {
    return [...this.#lines];
  }
}

class CostSheetBuilder extends TripBuilder {
  #perKm;
  #perNight;
  #perMeal;
  #total = 0;
  constructor(perKm, perNight, perMeal) {
    super();
    this.#perKm = perKm;
    this.#perNight = perNight;
    this.#perMeal = perMeal;
  }
  travel(from, to, km) {
    this.#total += km * this.#perKm;
  }
  stay(city, nights) {
    const paid = nights >= 3 ? nights - 1 : nights;
    this.#total += paid * this.#perNight;
  }
  meal(place) {
    this.#total += this.#perMeal;
  }
  total() {
    return this.#total;
  }
}

// ---- The program around your classes. ----
class CallNames extends TripBuilder {
  names = [];
  travel() {
    this.names.push("travel");
  }
  stay() {
    this.names.push("stay");
  }
  meal() {
    this.names.push("meal");
  }
}

class Both extends TripBuilder {
  constructor(...all) {
    super();
    this.all = all;
  }
  travel(from, to, km) {
    for (const b of this.all) b.travel(from, to, km);
  }
  stay(city, nights) {
    for (const b of this.all) b.stay(city, nights);
  }
  meal(place) {
    for (const b of this.all) b.meal(place);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let director = new TripDirector("pune");
const stops = [];
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "home") director = new TripDirector(a[0]);
  else if (name === "stop") stops.push(new Stop(a[0], Number(a[1]), Number(a[2])));
  else if (name === "clear") stops.length = 0;
  else {
    const [back, ...prices] = a.map(Number);
    const text = new TextPlanBuilder();
    if (name === "calls") {
      const calls = new CallNames();
      director.plan(stops, back, calls);
      out.push(calls.names.join(" ") || "-");
    } else if (name === "cost" || name === "both") {
      const cost = new CostSheetBuilder(...prices);
      director.plan(stops, back, name === "cost" ? cost : new Both(text, cost));
      out.push(name === "cost" ? cost.total() : `${text.lines().length} ${cost.total()}`);
    } else {
      director.plan(stops, back, text);
      if (name === "twice") {
        text.lines().push("scribble");
        director.plan(stops, back, text);
      }
      out.push(text.lines().join("\n") || "-");
    }
  }
}
console.log(out.join("\n"));
