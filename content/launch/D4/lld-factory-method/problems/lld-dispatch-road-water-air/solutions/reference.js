class Carrier {
  capacity() {
    throw new Error("write capacity in your class");
  }
  load(kg) {
    throw new Error("write load in your class");
  }
  travel(km) {
    throw new Error("write travel in your class");
  }
  unload() {
    throw new Error("write unload in your class");
  }
}

class Truck extends Carrier {
  capacity() {
    return 1000;
  }
  load(kg) {}
  travel(km) {
    return 20 * km;
  }
  unload() {}
}

class Boat extends Carrier {
  capacity() {
    return 3000;
  }
  load(kg) {}
  travel(km) {
    return 300 + 8 * km;
  }
  unload() {}
}

class Plane extends Carrier {
  #onBoard = 0;
  capacity() {
    return 400;
  }
  load(kg) {
    this.#onBoard += kg;
  }
  travel(km) {
    return 15 * km + 2 * this.#onBoard;
  }
  unload() {
    this.#onBoard = 0;
  }
}

const PAPER = 50;

class Dispatch {
  #orders = 0;
  #spent = 0;
  createCarrier() {
    throw new Error("write createCarrier in your class");
  }
  send(kg, km) {
    if (kg === 0) return -1;
    const carrier = this.createCarrier();
    let cost = PAPER;
    while (kg > 0) {
      const part = Math.min(kg, carrier.capacity());
      carrier.load(part);
      cost += carrier.travel(km);
      carrier.unload();
      kg -= part;
    }
    this.#orders++;
    this.#spent += cost;
    return cost;
  }
  orders() {
    return this.#orders;
  }
  spent() {
    return this.#spent;
  }
}

class RoadDispatch extends Dispatch {
  createCarrier() {
    return new Truck();
  }
}

class WaterDispatch extends Dispatch {
  createCarrier() {
    return new Boat();
  }
}

class AirDispatch extends Dispatch {
  createCarrier() {
    return new Plane();
  }
}

// ---- The program around your classes. ----
let log = [];

class Drone extends Carrier {
  capacity() {
    return 500;
  }
  load(kg) {
    log.push(`load-${kg}`);
  }
  travel(km) {
    log.push(`go-${km}`);
    return km;
  }
  unload() {
    log.push("unload");
  }
}

class DroneDispatch extends Dispatch {
  createCarrier() {
    log.push("make");
    return new Drone();
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const ways = { road: new RoadDispatch(), water: new WaterDispatch(), air: new AirDispatch(), drone: new DroneDispatch() };
for (const row of rows.slice(1)) {
  const [name, way, kg, km] = row.trim().split(" ");
  if (name === "send") {
    const cost = ways[way].send(Number(kg), Number(km));
    out.push(cost === -1 ? "refused" : cost);
  } else if (name === "log") {
    out.push(log.join(" ") || "-");
    log = [];
  } else out.push(name === "orders" ? ways[way].orders() : ways[way].spent());
}
console.log(out.join("\n"));
