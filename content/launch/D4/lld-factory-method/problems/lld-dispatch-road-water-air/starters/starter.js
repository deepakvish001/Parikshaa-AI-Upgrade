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

// TODO: write the carriers Truck, Boat and Plane, each a Carrier

class Dispatch {
  createCarrier() {
    throw new Error("write createCarrier in your class");
  }

  send(kg, km) {
    return 0;
  }

  orders() {
    return 0;
  }

  spent() {
    return 0;
  }
}

class RoadDispatch extends Dispatch {
  createCarrier() {
    return null;
  }
}

class WaterDispatch extends Dispatch {
  createCarrier() {
    return null;
  }
}

class AirDispatch extends Dispatch {
  createCarrier() {
    return null;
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
