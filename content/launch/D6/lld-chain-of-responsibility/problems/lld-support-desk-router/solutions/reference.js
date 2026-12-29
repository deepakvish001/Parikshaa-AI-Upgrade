class Ticket {
  constructor(id, topic, weight) {
    this.id = id;
    this.topic = topic;
    this.weight = weight;
  }
}

class Clock {
  hour() {
    throw new Error("write hour in your class");
  }
}

class Desk {
  name() {
    throw new Error("write name in your class");
  }
  offer(ticket) {
    throw new Error("write offer in your class");
  }
  finish(id) {
    throw new Error("write finish in your class");
  }
}

class Agent extends Desk {
  #name;
  #topics;
  #from;
  #to;
  #limit;
  #clock;
  #open = new Map();
  constructor(name, topics, from, to, limit, clock) {
    super();
    this.#name = name;
    this.#topics = new Set(topics);
    this.#from = from;
    this.#to = to;
    this.#limit = limit;
    this.#clock = clock;
  }
  name() {
    return this.#name;
  }
  #atWork() {
    const hour = this.#clock.hour();
    if (this.#from < this.#to) return this.#from <= hour && hour < this.#to;
    return hour >= this.#from || hour < this.#to;
  }
  offer(ticket) {
    if (!this.#topics.has(ticket.topic) || !this.#atWork()) return false;
    if (this.load() + ticket.weight > this.#limit) return false;
    this.#open.set(ticket.id, ticket.weight);
    return true;
  }
  finish(id) {
    return this.#open.delete(id);
  }
  load() {
    return [...this.#open.values()].reduce((sum, weight) => sum + weight, 0);
  }
}

class Waiting extends Desk {
  #name;
  #open = new Map();
  constructor(name) {
    super();
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  offer(ticket) {
    this.#open.set(ticket.id, ticket);
    return true;
  }
  finish(id) {
    return this.#open.delete(id);
  }
  ids() {
    return [...this.#open.keys()];
  }
  tickets() {
    return [...this.#open.values()];
  }
}

class Router {
  #waiting;
  #desks = [];
  #holder = new Map();
  constructor(waiting) {
    this.#waiting = waiting;
  }
  add(desk) {
    this.#desks.push(desk);
  }
  #place(ticket) {
    const desk = this.#desks.find((d) => d.offer(ticket));
    if (desk === undefined) return false;
    this.#holder.set(ticket.id, desk);
    return true;
  }
  route(ticket) {
    if (this.#holder.has(ticket.id)) return "again";
    if (!this.#place(ticket)) {
      this.#waiting.offer(ticket);
      this.#holder.set(ticket.id, this.#waiting);
    }
    return this.#holder.get(ticket.id).name();
  }
  close(id) {
    const desk = this.#holder.get(id);
    if (desk === undefined) return "none";
    this.#holder.delete(id);
    desk.finish(id);
    return desk.name();
  }
  retry() {
    const taken = [];
    for (const ticket of this.#waiting.tickets()) {
      if (!this.#place(ticket)) continue;
      this.#waiting.finish(ticket.id);
      taken.push(ticket.id);
    }
    return taken;
  }
}

// ---- The program around your classes. ----
class WallClock extends Clock {
  now = 9;
  hour() {
    return this.now;
  }
}

class Robot extends Desk {
  constructor(name, n) {
    super();
    this.own = name;
    this.n = n;
    this.open = new Set();
    this.offers = [];
  }
  name() {
    return this.own;
  }
  offer(ticket) {
    this.offers.push(ticket.id);
    if (ticket.weight > 1 || this.open.size >= this.n) return false;
    this.open.add(ticket.id);
    return true;
  }
  finish(id) {
    return this.open.delete(id);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const clock = new WallClock();
const rest = new Waiting("rest");
const router = new Router(rest);
const desks = new Map();
const topics = [];
const show = (ids) => out.push(ids.join(" ") || "-");
for (const row of rows.slice(1)) {
  const [word, name, ...a] = row.trim().split(" ");
  if (word === "agent") {
    topics.length = 0;
    topics.push(...a.slice(3));
    desks.set(name, new Agent(name, topics, Number(a[0]), Number(a[1]), Number(a[2]), clock));
    router.add(desks.get(name));
  } else if (word === "robot") {
    desks.set(name, new Robot(name, Number(a[0])));
    router.add(desks.get(name));
  } else if (word === "time") clock.now = Number(name);
  else if (word === "route") out.push(router.route(new Ticket(name, a[0], Number(a[1]))));
  else if (word === "close") out.push(router.close(name));
  else if (word === "retry") show(router.retry());
  else if (word === "waiting") show(rest.ids());
  else if (word === "load") out.push(desks.get(name).load());
  else {
    show(desks.get(name).offers);
    desks.get(name).offers = [];
  }
}
console.log(out.join("\n"));
