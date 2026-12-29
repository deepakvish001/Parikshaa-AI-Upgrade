class DeliveryDesk {
  openCity(name, base, perKm, maxKm, freeFrom) {
    return false; // TODO
  }

  fee(city, total, km) {
    if (total >= 99) {
      if (city === "pune") {
        if (km <= 12) {
          if (total >= 500) {
            return 0;
          } else {
            return 20 + 5 * km;
          }
        } else {
          return -1;
        }
      } else {
        if (city === "nashik") {
          if (km <= 8) {
            if (total >= 400) {
              return 0;
            } else {
              return 15 + 4 * km;
            }
          } else {
            return -1;
          }
        } else {
          return -1;
        }
      }
    } else {
      return -1;
    }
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
