class Ride {
  constructor(km, minutes, hour, area) {
    this.km = km;
    this.minutes = minutes;
    this.hour = hour;
    this.area = area;
  }
}

class Fare {
  price(ride) {
    throw new Error("write price in your class");
  }
}

class Condition {
  matches(ride) {
    throw new Error("write matches in your class");
  }
}

class PerKm extends Fare {
  #base;
  #perKm;
  constructor(base, perKm) {
    super();
    this.#base = base;
    this.#perKm = perKm;
  }
  price(ride) {
    return this.#base + ride.km * this.#perKm;
  }
}

class PerMinute extends Fare {
  #perMinute;
  #least;
  constructor(perMinute, least) {
    super();
    this.#perMinute = perMinute;
    this.#least = least;
  }
  price(ride) {
    return Math.max(this.#least, ride.minutes * this.#perMinute);
  }
}

class Surge extends Fare {
  #fare;
  #percent;
  constructor(fare, percent) {
    super();
    this.#fare = fare;
    this.#percent = percent;
  }
  price(ride) {
    const inner = this.#fare.price(ride);
    return inner + Math.floor((inner * this.#percent) / 100);
  }
}

class Capped extends Fare {
  #fare;
  #most;
  constructor(fare, most) {
    super();
    this.#fare = fare;
    this.#most = most;
  }
  price(ride) {
    return Math.min(this.#most, this.#fare.price(ride));
  }
}

class HoursBetween extends Condition {
  #start;
  #end;
  constructor(start, end) {
    super();
    this.#start = start;
    this.#end = end;
  }
  matches({ hour }) {
    if (this.#start < this.#end) return this.#start <= hour && hour < this.#end;
    return hour >= this.#start || hour < this.#end;
  }
}

class LongerThan extends Condition {
  #km;
  constructor(km) {
    super();
    this.#km = km;
  }
  matches(ride) {
    return ride.km > this.#km;
  }
}

class FareDesk {
  #usual;
  #rules = new Map();
  constructor(usual) {
    this.#usual = usual;
  }
  addRule(name, condition, fare) {
    this.#rules.set(name, { condition, fare });
  }
  dropRule(name) {
    return this.#rules.delete(name);
  }
  capRule(name, most) {
    const rule = this.#rules.get(name);
    if (rule === undefined) return false;
    rule.fare = new Capped(rule.fare, most);
    return true;
  }
  charge(ride) {
    for (const [name, { condition, fare }] of this.#rules) {
      if (condition.matches(ride)) return `${name} ${fare.price(ride)}`;
    }
    return `usual ${this.#usual.price(ride)}`;
  }
}

// ---- The program around your classes. ----
class RoundUp extends Fare {
  constructor(fare, step) {
    super();
    this.fare = fare;
    this.step = step;
  }
  price(ride) {
    return Math.ceil(this.fare.price(ride) / this.step) * this.step;
  }
}

class InArea extends Condition {
  constructor(area) {
    super();
    this.area = area;
  }
  matches(ride) {
    return ride.area === this.area;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const plain = { km: PerKm, minute: PerMinute };
const around = { surge: Surge, cap: Capped, round: RoundUp };
const out = [];
const shelf = new Map();
let desk = null;
for (const row of rows.slice(1)) {
  const [word, a, b, c, d, e] = row.trim().split(" ");
  if (word === "fare") {
    if (b in plain) shelf.set(a, new plain[b](Number(c), Number(d)));
    else shelf.set(a, new around[b](shelf.get(c), Number(d)));
  } else if (word === "desk") desk = new FareDesk(shelf.get(a));
  else if (word === "rule") {
    let condition = new InArea(d);
    if (c === "hours") condition = new HoursBetween(Number(d), Number(e));
    if (c === "longer") condition = new LongerThan(Number(d));
    desk.addRule(a, condition, shelf.get(b));
  } else if (word === "drop") out.push(desk.dropRule(a) ? "dropped" : "unknown");
  else if (word === "cap") out.push(desk.capRule(a, Number(b)) ? "capped" : "unknown");
  else out.push(desk.charge(new Ride(Number(a), Number(b), Number(c), d)));
}
console.log(out.join("\n"));
