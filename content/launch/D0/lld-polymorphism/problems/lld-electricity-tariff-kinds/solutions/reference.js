class Tariff {
  cost(day, night) {
    throw new Error("write cost in your class");
  }
}

class SlabTariff extends Tariff {
  #limit;
  #low;
  #high;
  constructor(limit, low, high) {
    super();
    this.#limit = limit;
    this.#low = low;
    this.#high = high;
  }
  cost(day, night) {
    const units = day + night;
    const cheap = Math.min(units, this.#limit);
    return cheap * this.#low + (units - cheap) * this.#high;
  }
}

class FlatTariff extends Tariff {
  #fixed;
  #rate;
  constructor(fixed, rate) {
    super();
    this.#fixed = fixed;
    this.#rate = rate;
  }
  cost(day, night) {
    return this.#fixed + (day + night) * this.#rate;
  }
}

class NightTariff extends Tariff {
  #dayRate;
  #nightRate;
  constructor(dayRate, nightRate) {
    super();
    this.#dayRate = dayRate;
    this.#nightRate = nightRate;
  }
  cost(day, night) {
    return day * this.#dayRate + night * this.#nightRate;
  }
}

class Meter {
  #tariff;
  #day = 0;
  #night = 0;
  #closed = 0;
  constructor(tariff) {
    this.#tariff = tariff;
  }
  use(day, night) {
    this.#day += day;
    this.#night += night;
  }
  switchTo(tariff) {
    this.#closed = this.due();
    this.#day = 0;
    this.#night = 0;
    this.#tariff = tariff;
  }
  due() {
    return this.#closed + this.#tariff.cost(this.#day, this.#night);
  }
}

// ---- The program around your classes. ----
class SolarTariff extends Tariff {
  constructor(free, rate) {
    super();
    this.free = free;
    this.rate = rate;
  }
  cost(day, night) {
    return (Math.max(0, day - this.free) + night) * this.rate;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const kinds = { slab: SlabTariff, flat: FlatTariff, night: NightTariff, solar: SolarTariff };
const tariffs = {};
const meters = {};
for (const row of rows.slice(1)) {
  const [name, who, ...a] = row.trim().split(" ");
  if (name in kinds) tariffs[who] = new kinds[name](...a.map(Number));
  else if (name === "meter") meters[who] = new Meter(tariffs[a[0]]);
  else if (name === "use") meters[who].use(Number(a[0]), Number(a[1]));
  else if (name === "switch") meters[who].switchTo(tariffs[a[0]]);
  else out.push(meters[who].due());
}
console.log(out.join("\n"));
