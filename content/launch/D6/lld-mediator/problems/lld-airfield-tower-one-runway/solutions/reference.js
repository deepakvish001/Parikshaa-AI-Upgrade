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
  #name;
  #fuel;
  #tower;
  #state = "flying";
  constructor(name, fuel, tower) {
    super();
    this.#name = name;
    this.#fuel = fuel;
    this.#tower = tower;
  }
  name() {
    return this.#name;
  }
  need() {
    return Math.max(0, 100 - this.#fuel);
  }
  onCleared() {
    this.#state = "runway";
  }
  burn(minutes) {
    this.#fuel = Math.max(0, this.#fuel - minutes);
  }
  land() {
    const answer = this.#tower.request(this);
    if (answer === "wait") this.#state = "waiting";
    return answer;
  }
  leave() {
    const gone = this.#tower.release(this.#name);
    if (gone) this.#state = "parked";
    return gone;
  }
  divert() {
    const gone = this.#tower.cancel(this.#name);
    if (gone) this.#state = "flying";
    return gone;
  }
  state() {
    return this.#state;
  }
}

class ControlTower extends Tower {
  #runway = null;
  #line = [];
  request(aircraft) {
    if (aircraft === this.#runway || this.#line.includes(aircraft)) return "again";
    this.#line.push(aircraft);
    if (this.#runway) return "wait";
    this.#giveRunway();
    return "cleared";
  }
  release(name) {
    if (this.onRunway() !== name) return false;
    this.#runway = null;
    this.#giveRunway();
    return true;
  }
  cancel(name) {
    const before = this.#line.length;
    this.#line = this.#line.filter((a) => a.name() !== name);
    return this.#line.length < before;
  }
  onRunway() {
    return this.#runway ? this.#runway.name() : "";
  }
  waiting() {
    return this.#inOrder().map((a) => a.name());
  }
  #inOrder() {
    return [...this.#line].sort((a, b) => b.need() - a.need());
  }
  #giveRunway() {
    if (this.#line.length === 0) return;
    const chosen = this.#inOrder()[0];
    this.#line = this.#line.filter((a) => a !== chosen);
    this.#runway = chosen;
    chosen.onCleared();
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
