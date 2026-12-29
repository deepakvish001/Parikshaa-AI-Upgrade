class Tariff {
  cost(day, night) {
    throw new Error("write cost in your class");
  }
}

class SlabTariff extends Tariff {
  constructor(limit, low, high) {
    super();
    this.limit = limit;
    this.low = low;
    this.high = high;
  }
}

class FlatTariff extends Tariff {
  constructor(fixed, rate) {
    super();
    this.fixed = fixed;
    this.rate = rate;
  }
}

class NightTariff extends Tariff {
  constructor(dayRate, nightRate) {
    super();
    this.dayRate = dayRate;
    this.nightRate = nightRate;
  }
}

class Meter {
  #tariff;
  #day = 0;
  #night = 0;
  constructor(tariff) {
    this.#tariff = tariff;
  }

  use(day, night) {
    this.#day += day;
    this.#night += night;
  }

  switchTo(tariff) {
    this.#tariff = tariff; // TODO: older units must keep the older tariff
  }

  due() {
    const t = this.#tariff;
    const units = this.#day + this.#night;
    if (t instanceof SlabTariff) {
      if (units <= t.limit) return units * t.low;
      return t.limit * t.low + (units - t.limit) * t.high;
    }

    if (t instanceof FlatTariff) return t.fixed + units * t.rate;
    if (t instanceof NightTariff) return this.#day * t.dayRate + this.#night * t.nightRate;
    return 0;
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
