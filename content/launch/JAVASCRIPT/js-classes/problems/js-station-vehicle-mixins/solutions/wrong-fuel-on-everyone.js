class Vehicle {
  constructor(name) {
    this.name = name;
  }
  describe() {
    return this.name;
  }
  reset() {}
}

const Fuelled = (Base) => {
  Vehicle.prototype.fuel = function (x) {
    this.litres = Math.min(100, (this.litres || 0) + x);
    return this.litres;
  };
  return class extends Base {
    litres = 0;
    fuel(x) {
      this.litres = Math.min(100, this.litres + x);
      return this.litres;
    }
    describe() {
      return `${super.describe()} fuel=${this.litres}`;
    }
    reset() {
      super.reset();
      this.litres = 0;
    }
  };
};

const Ticketed = (Base) =>
  class extends Base {
    sold = 0;
    sell(k) {
      if (this.sold + k > 40) return false;
      this.sold += k;
      return true;
    }
    describe() {
      return `${super.describe()} sold=${this.sold}`;
    }
    reset() {
      super.reset();
      this.sold = 0;
    }
  };

const Delayed = (Base) =>
  class extends Base {
    minutes = 0;
    late(m) {
      this.minutes += m;
      return this.minutes;
    }
    describe() {
      return `${super.describe()} late=${this.minutes}`;
    }
    reset() {
      super.reset();
      this.minutes = 0;
    }
  };

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const mixin = { F: Fuelled, T: Ticketed, D: Delayed };
const made = new Map();
function classFor(letters) {
  if (!made.has(letters)) {
    let C = Vehicle;
    for (const c of letters) if (c !== "-") C = mixin[c](C);
    made.set(letters, C);
  }
  return made.get(letters);
}
const cars = [];
const out = [];
for (let i = 1; i <= q; i++) {
  const [op, a, b] = lines[i].split(" ");
  if (op === "new") {
    const C = classFor(b);
    cars.push(new C(a));
    continue;
  }
  const car = cars[a - 1];
  if (op === "has") out.push(["fuel", "sell", "late"].filter((m) => typeof car[m] === "function").join(" ") || "plain");
  else if (op === "show") out.push(car.describe());
  else if (op === "reset") car.reset();
  else if (typeof car[op] !== "function") out.push("none");
  else {
    const result = car[op](Number(b));
    out.push(op === "sell" ? (result ? "yes" : "no") : String(result));
  }
}
console.log(out.join("\n"));
