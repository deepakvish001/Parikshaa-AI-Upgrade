class Tariff {
  nightPrice(base, day) {
    throw new Error("write nightPrice in your class");
  }
}

class Hotel {
  constructor(tariff) {} // TODO
  addType(type, rooms, base) {
    return false;
  }

  setTariff(tariff) {}
  free(type, arrive, leave) {
    return 0;
  }

  book(type, arrive, leave) {
    return 0;
  }

  change(number, arrive, leave) {
    return false;
  }

  cancel(number) {
    return false;
  }

  prices(number) {
    return [];
  }
}

// ---- The program around your classes. ----
class Plain extends Tariff {
  nightPrice(base, day) {
    return base;
  }
}

class Season extends Tariff {
  constructor(first, last, percent) {
    super();
    Object.assign(this, { first, last, percent });
  }

  nightPrice(base, day) {
    return base + (this.first <= day && day <= this.last ? Math.floor((base * this.percent) / 100) : 0);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const hotel = new Hotel(new Plain());
const word = (ok) => (ok ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, type, ...rest] = row.trim().split(" ");
  const [a, b] = rest.map(Number);
  if (name === "plain") hotel.setTariff(new Plain());
  else if (name === "season") hotel.setTariff(new Season(Number(type), a, b));
  else if (name === "type") out.push(word(hotel.addType(type, a, b)));
  else if (name === "free") out.push(hotel.free(type, a, b));
  else if (name === "book") out.push(hotel.book(type, a, b));
  else if (name === "change") out.push(word(hotel.change(Number(type), a, b)));
  else if (name === "cancel") out.push(word(hotel.cancel(Number(type))));
  else {
    const prices = hotel.prices(Number(type));
    out.push(prices.join(" ") || "-");
    prices.length = 0;
  }
}

console.log(out.join("\n"));
