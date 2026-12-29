const LEAST_ORDER = 99;

class DeliveryDesk {
  #cities = new Map([
    ["pune", { base: 20, perKm: 5, maxKm: 12, freeFrom: 500 }],
    ["nashik", { base: 15, perKm: 4, maxKm: 8, freeFrom: 400 }],
  ]);
  openCity(name, base, perKm, maxKm, freeFrom) {
    if (this.#cities.has(name)) return false;
    this.#cities.set(name, { base, perKm, maxKm, freeFrom });
    return true;
  }
  fee(city, total, km) {
    const rates = this.#cities.get(city);
    if (!rates || total < LEAST_ORDER) return -1;
    if (km > rates.maxKm) return -1;
    if (total >= rates.freeFrom) return 0;
    return rates.base + rates.perKm * km;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const desks = { 1: new DeliveryDesk(), 2: new DeliveryDesk() };
const out = [];
for (const row of rows.slice(1)) {
  const [command, number, city, ...rest] = row.trim().split(" ");
  const a = rest.map(Number);
  if (command === "open") out.push(desks[number].openCity(city, ...a) ? "opened" : "refused");
  else out.push(desks[number].fee(city, a[0], a[1]));
}
console.log(out.join("\n"));
