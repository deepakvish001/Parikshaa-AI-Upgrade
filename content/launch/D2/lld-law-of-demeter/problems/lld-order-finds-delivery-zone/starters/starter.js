class Zoned {
  zone() {
    throw new Error("write zone in your class");
  }
}

class City extends Zoned {
  #zone;
  constructor(zone) {
    super();
    this.#zone = zone;
  }

  setZone(zone) {
    this.#zone = zone;
  }

  zone() {
    return this.#zone;
  }
}

class CityHome extends Zoned {
  constructor(city) {
    super();
    this.city = city;
  }

  zone() {
    return 0; // TODO
  }
}

class Customer extends Zoned {
  home = null;
  moveTo(home) {
    this.home = home;
  }

  zone() {
    return 0;
  }
}

class Order {
  #buyer;
  #price;
  constructor(buyer, price) {
    this.#buyer = buyer;
    this.#price = price;
  }

  zone() {
    if (!(this.#buyer instanceof Customer)) return 0;
    if (!(this.#buyer.home instanceof CityHome)) return 0;
    return this.#buyer.home.city.zone();
  }

  fee() {
    const zone = this.zone();
    if (zone === 0) return -1;
    return this.#price >= 1000 && zone <= 2 ? 0 : 30 * zone;
  }

  ship() {
    return false;
  }
}

// ---- The program around your classes. ----
class Village extends Zoned {
  constructor(number) {
    super();
    this.number = number;
  }

  zone() {
    return this.number;
  }
}

class Counter extends Zoned {
  zone() {
    return 1;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const cities = new Map();
const customers = new Map();
const orders = new Map();
for (const row of rows.slice(1)) {
  const [name, id, a, b] = row.trim().split(" ");
  if (name === "city") cities.set(id, new City(Number(a)));
  else if (name === "rezone") cities.get(id).setZone(Number(a));
  else if (name === "customer") customers.set(id, new Customer());
  else if (name === "home") customers.get(id).moveTo(new CityHome(cities.get(a)));
  else if (name === "village") customers.get(id).moveTo(new Village(Number(a)));
  else if (name === "order") orders.set(id, new Order(customers.get(a), Number(b)));
  else if (name === "counter") orders.set(id, new Order(new Counter(), Number(a)));
  else if (name === "ask") out.push(orders.get(id).zone() + " " + orders.get(id).fee());
  else out.push(orders.get(id).ship() ? "yes" : "no");
}

console.log(out.join("\n"));
