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
  constructor(base, perKm) {
    super(); // TODO
  }

  price(ride) {
    return 0;
  }
}

class PerMinute extends Fare {
  constructor(perMinute, least) {
    super();
  }

  price(ride) {
    return 0;
  }
}

class Surge extends Fare {
  constructor(fare, percent) {
    super();
  }

  price(ride) {
    return 0;
  }
}

class Capped extends Fare {
  constructor(fare, most) {
    super();
  }

  price(ride) {
    return 0;
  }
}

class HoursBetween extends Condition {
  constructor(start, end) {
    super();
  }

  matches(ride) {
    return false;
  }
}

class LongerThan extends Condition {
  constructor(km) {
    super();
  }

  matches(ride) {
    return false;
  }
}

class FareDesk {
  constructor(usual) {}
  addRule(name, condition, fare) {}
  dropRule(name) {
    return false;
  }

  capRule(name, most) {
    return false;
  }

  charge(ride) {
    return "";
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
