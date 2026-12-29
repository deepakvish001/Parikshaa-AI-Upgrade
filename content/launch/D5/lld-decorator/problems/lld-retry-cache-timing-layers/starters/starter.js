class Service {
  call(key) {
    throw new Error("write the method call in your class");
  }
}

class Clock {
  #time = 0;
  now() {
    return this.#time;
  }

  sleep(ms) {
    this.#time += ms;
  }
}

class Counts {
  #numbers = new Map();
  add(name, amount) {
    this.#numbers.set(name, this.get(name) + amount);
  }

  get(name) {
    return this.#numbers.get(name) ?? 0;
  }
}

class Retry extends Service {
  constructor(inner, tries, wait, clock, counts) {
    super(); // TODO
  }

  call(key) {
    return 0;
  }
}

class Cache extends Service {
  constructor(inner, life, clock, counts) {
    super();
  }

  call(key) {
    return 0;
  }
}

class Timing extends Service {
  constructor(inner, clock, counts) {
    super();
  }

  call(key) {
    return 0;
  }
}

class Client extends Service {
  constructor(service, tries, wait, life, clock, counts) {
    super();
  }

  call(key) {
    return 0;
  }
}

// ---- The program around your classes. ----
class Remote extends Service {
  values = new Map();
  slow = 0;
  failing = 0;
  visits = 0;
  constructor(clock) {
    super();
    this.clock = clock;
  }

  call(key) {
    this.visits++;
    this.clock.sleep(this.slow);
    if (this.failing > 0) {
      this.failing--;
      return -1;
    }

    return this.values.get(key) ?? -1;
  }
}

const clock = new Clock();
const remote = new Remote(clock);

function stacked(order, tries, wait, life, counts) {
  let service = remote;
  for (const letter of order) {
    if (letter === "r") service = new Retry(service, tries, wait, clock, counts);
    else if (letter === "c") service = new Cache(service, life, clock, counts);
    else service = new Timing(service, clock, counts);
  }

  return service;
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const made = new Map();
const names = ["calls", "hits", "misses", "stale", "retries", "gaveup", "ms"];
for (const row of rows.slice(1)) {
  const [name, x, ...a] = row.trim().split(" ");
  if (name === "set") remote.values.set(x, Number(a[0]));
  else if (name === "slow") remote.slow = Number(x);
  else if (name === "fail") remote.failing = Number(x);
  else if (name === "pass") clock.sleep(Number(x));
  else if (name === "client") {
    const counts = new Counts();
    made.set(x, { service: new Client(remote, ...a.map(Number), clock, counts), counts });
  } else if (name === "stack") {
    const counts = new Counts();
    made.set(x, { service: stacked(a[0], ...a.slice(1).map(Number), counts), counts });
  } else if (name === "ask") out.push(made.get(x).service.call(a[0]));
  else if (name === "counts") out.push(names.map((n) => made.get(x).counts.get(n)).join(" "));
  else out.push(remote.visits);
}

console.log(out.join("\n"));
