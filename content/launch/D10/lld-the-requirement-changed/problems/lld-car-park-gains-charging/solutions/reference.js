class Pass {
  minutesToPay(from, to) {
    throw new Error("write minutesToPay in your class");
  }
  stayed(from, to) {
    throw new Error("write stayed in your class");
  }
}

class PeriodPass extends Pass {
  #first;
  #last;
  constructor(first, last) {
    super();
    this.#first = first;
    this.#last = last;
  }
  minutesToPay(from, to) {
    const free = Math.max(0, Math.min(to, this.#last) - Math.max(from, this.#first));
    return to - from - free;
  }
  stayed(from, to) {}
}

class MinutesPass extends Pass {
  #left;
  constructor(minutes) {
    super();
    this.#left = minutes;
  }
  minutesToPay(from, to) {
    return Math.max(0, to - from - this.#left);
  }
  stayed(from, to) {
    this.#left = Math.max(0, this.#left - (to - from));
  }
}

class CarPark {
  #slots;
  #charging;
  #rate;
  #unitPrice;
  #stays = new Map(); // plate -> { slot, since, units }
  #passes = new Map(); // plate -> Pass
  constructor(slots, charging, rate, unitPrice) {
    this.#slots = slots;
    this.#charging = new Set(charging);
    this.#rate = rate;
    this.#unitPrice = unitPrice;
  }
  enter(plate, needsCharger, now) {
    if (this.#stays.has(plate)) return 0;
    const free = this.free();
    const withCharger = free.find((slot) => this.#charging.has(slot)) ?? 0;
    const plain = free.find((slot) => !this.#charging.has(slot)) ?? 0;
    const slot = needsCharger || plain === 0 ? withCharger : plain;
    if (slot > 0) this.#stays.set(plate, { slot, since: now, units: 0 });
    return slot;
  }
  charge(plate, units) {
    const stay = this.#stays.get(plate);
    if (!stay || !this.#charging.has(stay.slot)) return false;
    stay.units += units;
    return true;
  }
  setPass(plate, pass) {
    this.#passes.set(plate, pass);
  }
  fee(plate, now) {
    const stay = this.#stays.get(plate);
    if (!stay) return -1;
    const pass = this.#passes.get(plate);
    const minutes = pass ? pass.minutesToPay(stay.since, now) : now - stay.since;
    return Math.ceil(minutes / 60) * this.#rate + stay.units * this.#unitPrice;
  }
  leave(plate, now) {
    const fee = this.fee(plate, now);
    const stay = this.#stays.get(plate);
    if (stay) {
      this.#passes.get(plate)?.stayed(stay.since, now);
      this.#stays.delete(plate);
    }
    return fee;
  }
  free() {
    const taken = new Set([...this.#stays.values()].map((stay) => stay.slot));
    const out = [];
    for (let slot = 1; slot <= this.#slots; slot++) if (!taken.has(slot)) out.push(slot);
    return out;
  }
}

// ---- The program around your classes. ----
class FreeStays extends Pass {
  constructor(stays) {
    super();
    this.left = stays;
  }
  minutesToPay(from, to) {
    return this.left > 0 ? 0 : to - from;
  }
  stayed(from, to) {
    this.left--;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const passes = new Map();
let park = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  const n = a.map(Number);
  if (name === "park") park = new CarPark(n[0], n.slice(4), n[1], n[2]);
  else if (name === "period") passes.set(a[0], new PeriodPass(n[1], n[2]));
  else if (name === "minutes") passes.set(a[0], new MinutesPass(n[1]));
  else if (name === "stays") passes.set(a[0], new FreeStays(n[1]));
  else if (name === "give") park.setPass(a[0], passes.get(a[1]));
  else if (name === "enter") out.push(park.enter(a[0], a[1] === "electric", n[2]));
  else if (name === "charge") out.push(park.charge(a[0], n[1]) ? "yes" : "no");
  else if (name === "fee") out.push(park.fee(a[0], n[1]));
  else if (name === "leave") out.push(park.leave(a[0], n[1]));
  else out.push(park.free().join(" ") || "-");
}
console.log(out.join("\n"));
