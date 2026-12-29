class Pass {
  minutesToPay(from, to) {
    throw new Error("write minutesToPay in your class");
  }

  stayed(from, to) {
    throw new Error("write stayed in your class");
  }
}

class PeriodPass extends Pass {
  constructor(first, last) {
    super(); // TODO: a pass for some days
  }

  minutesToPay(from, to) {
    return to - from;
  }

  stayed(from, to) {}
}

class MinutesPass extends Pass {
  constructor(minutes) {
    super(); // new: a pass with prepaid minutes
  }

  minutesToPay(from, to) {
    return to - from;
  }

  stayed(from, to) {}
}

class CarPark {
  constructor(slots, charging, rate, unitPrice) {
    this.rate = rate;
    this.plates = new Array(slots + 1).fill(null); // slot -> plate, slot 0 is not used
    this.since = new Array(slots + 1).fill(0);
  }

  enter(plate, needsCharger, now) {
    if (this.plates.includes(plate)) return 0;
    for (let slot = 1; slot < this.plates.length; slot++) {
      if (this.plates[slot] === null) {
        this.plates[slot] = plate;
        this.since[slot] = now;
        return slot;
      }
    }

    return 0;
  }

  charge(plate, units) {
    return false; // new
  }

  setPass(plate, pass) {} // new
  fee(plate, now) {
    const slot = this.plates.indexOf(plate);
    if (slot === -1) return -1;
    const minutes = now - this.since[slot];
    let hours = Math.floor(minutes / 60);
    if (minutes % 60 > 0) hours++;
    return hours * this.rate;
  }

  leave(plate, now) {
    const slot = this.plates.indexOf(plate);
    if (slot === -1) return -1;
    const minutes = now - this.since[slot];
    let hours = Math.floor(minutes / 60);
    if (minutes % 60 > 0) hours++;
    this.plates[slot] = null;
    return hours * this.rate;
  }

  free() {
    const out = [];
    for (let slot = 1; slot < this.plates.length; slot++) {
      if (this.plates[slot] === null) out.push(slot);
    }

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
