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
  #city;
  constructor(city) {
    super();
    this.#city = city;
  }
  zone() {
    return this.#city.zone();
  }
}

class Customer extends Zoned {
  #home = null;
  moveTo(home) {
    this.#home = home;
  }
  zone() {
    return this.#home ? this.#home.zone() : 0;
  }
}

class Order {
  #buyer;
  #price;
  #shippedZone = 0;
  constructor(buyer, price) {
    this.#buyer = buyer;
    this.#price = price;
  }
  zone() {
    return this.#shippedZone || this.#buyer.zone();
  }
  fee() {
    const zone = this.zone();
    if (zone === 0) return -1;
    return this.#price >= 1000 && zone <= 2 ? 0 : 30 * zone;
  }
  ship() {
    if (this.#shippedZone) return false;
    this.#shippedZone = this.#buyer.zone();
    return this.#shippedZone !== 0;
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
