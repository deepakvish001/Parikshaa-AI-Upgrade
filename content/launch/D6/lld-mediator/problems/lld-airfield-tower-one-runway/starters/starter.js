class Aircraft {
  name() {
    throw new Error("write name in your class");
  }

  need() {
    throw new Error("write need in your class");
  }

  onCleared() {
    throw new Error("write onCleared in your class");
  }
}

// A Tower has request(aircraft), release(name) and cancel(name).
class Tower {}

class Plane extends Aircraft {
  constructor(name, fuel, tower) {
    super(); // TODO
  }

  name() {
    return "";
  }

  need() {
    return 0;
  }

  onCleared() {}
  burn(minutes) {}
  land() {
    return "";
  }

  leave() {
    return false;
  }

  divert() {
    return false;
  }

  state() {
    return "";
  }
}

class ControlTower extends Tower {
  request(aircraft) {
    return "";
  }

  release(name) {
    return false;
  }

  cancel(name) {
    return false;
  }

  onRunway() {
    return "";
  }

  waiting() {
    return [];
  }
}

// ---- The program around your classes. ----
const out = [];

class Drone extends Aircraft {
  constructor(name, need, tower) {
    super();
    this.id = name;
    this.level = need;
    this.tower = tower;
  }

  name() {
    return this.id;
  }

  need() {
    return this.level;
  }

  onCleared() {
    out.push(`${this.id} in and out`);
    this.tower.release(this.id);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const towers = { north: new ControlTower(), south: new ControlTower() };
const fleet = new Map();
const yes = (ok) => (ok ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [c, name, n, t] = row.trim().split(" ");
  const x = fleet.get(name);
  if (c === "plane") fleet.set(name, new Plane(name, Number(n), towers[t]));
  else if (c === "drone") fleet.set(name, new Drone(name, Number(n), towers[t]));
  else if (c === "land") out.push(x instanceof Plane ? x.land() : x.tower.request(x));
  else if (c === "divert") out.push(yes(x instanceof Plane ? x.divert() : x.tower.cancel(name)));
  else if (c === "leave") out.push(yes(x.leave()));
  else if (c === "burn") x.burn(Number(n));
  else if (c === "raise") x.level = Number(n);
  else if (c === "state") out.push(x.state());
  else out.push(`${towers[name].onRunway() || "-"} | ${towers[name].waiting().join(" ") || "-"}`);
}

console.log(out.join("\n"));
