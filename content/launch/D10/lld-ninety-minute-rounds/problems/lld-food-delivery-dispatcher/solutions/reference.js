class RiderRule {
  cost(steps, done) {
    throw new Error("write cost in your class");
  }
}

class Log {
  assigned(order, rider) {
    throw new Error("write assigned in your class");
  }
}

class Nearest extends RiderRule {
  cost(steps) {
    return steps;
  }
}

class FewestDone extends RiderRule {
  cost(steps, done) {
    return done;
  }
}

class Rider {
  done = 0;
  resting = false;
  order = null;
  constructor(name, x, y) {
    this.name = name;
    this.place = [x, y];
  }
  isFree() {
    return this.order === null && !this.resting;
  }
  stepsTo([x, y]) {
    return Math.abs(this.place[0] - x) + Math.abs(this.place[1] - y);
  }
}

class Order {
  state = "waiting";
  rider = null;
  constructor(id, start, end) {
    this.id = id;
    this.start = start;
    this.end = end;
  }
  isClosed() {
    return this.state === "done" || this.state === "cancelled";
  }
  /** Ends the order and returns the rider who had it, or null. */
  close(state) {
    const had = this.rider;
    this.state = state;
    this.rider = null;
    if (had) had.order = null;
    return had;
  }
}

class Dispatcher {
  #rule;
  #log;
  #riders = new Map();
  #orders = new Map();
  #waiting = [];
  constructor(rule, log) {
    this.#rule = rule;
    this.#log = log;
  }
  setRule(rule) {
    this.#rule = rule;
  }
  addRider(name, x, y) {
    if (this.#riders.has(name)) return false;
    const rider = new Rider(name, x, y);
    this.#riders.set(name, rider);
    this.#serve(rider);
    return true;
  }
  order(id, fromX, fromY, toX, toY) {
    if (this.#orders.has(id)) return "no";
    const order = new Order(id, [fromX, fromY], [toX, toY]);
    this.#orders.set(id, order);
    let best = null;
    let lowest = Infinity;
    for (const rider of this.#riders.values()) {
      if (!rider.isFree()) continue;
      const cost = this.#rule.cost(rider.stepsTo(order.start), rider.done);
      if (cost < lowest) [best, lowest] = [rider, cost];
    }
    if (best) this.#assign(order, best);
    else this.#waiting.push(order);
    return order.state;
  }
  #assign(order, rider) {
    order.rider = rider;
    rider.order = order;
    order.state = `on:${rider.name}`;
    this.#log.assigned(order.id, rider.name);
  }
  /** Every way to become free ends here. */
  #serve(rider) {
    if (rider.isFree() && this.#waiting.length > 0) this.#assign(this.#waiting.shift(), rider);
  }
  delivered(id) {
    const order = this.#orders.get(id);
    if (!order?.rider) return false;
    const rider = order.close("done");
    rider.place = order.end;
    rider.done++;
    this.#serve(rider);
    return true;
  }
  cancel(id) {
    const order = this.#orders.get(id);
    if (!order || order.isClosed()) return false;
    const rider = order.close("cancelled");
    if (rider) this.#serve(rider);
    else this.#waiting.splice(this.#waiting.indexOf(order), 1);
    return true;
  }
  rest(rider) {
    return this.#setResting(rider, true);
  }
  back(rider) {
    return this.#setResting(rider, false);
  }
  #setResting(name, resting) {
    const rider = this.#riders.get(name);
    if (!rider || rider.resting === resting) return false;
    rider.resting = resting;
    this.#serve(rider);
    return true;
  }
  status(id) {
    return this.#orders.get(id)?.state ?? "unknown";
  }
}

// ---- The program around your classes. ----
class Mixed extends RiderRule {
  constructor(weight) {
    super();
    this.weight = weight;
  }
  cost(steps, done) {
    return steps + this.weight * done;
  }
}

class Diary extends Log {
  entries = [];
  assigned(order, rider) {
    this.entries.push(`${order}>${rider}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const diary = new Diary();
const desk = new Dispatcher(new Nearest(), diary);
for (const row of rows.slice(1)) {
  const [name, a, ...rest] = row.trim().split(" ");
  if (name === "nearest") desk.setRule(new Nearest());
  else if (name === "fewest") desk.setRule(new FewestDone());
  else if (name === "mixed") desk.setRule(new Mixed(Number(a)));
  else if (name === "log") out.push(diary.entries.splice(0).join(" ") || "-");
  else {
    const answer = desk[name === "rider" ? "addRider" : name](a, ...rest.map(Number));
    out.push(typeof answer === "string" ? answer : answer ? "yes" : "no");
  }
}
console.log(out.join("\n"));
