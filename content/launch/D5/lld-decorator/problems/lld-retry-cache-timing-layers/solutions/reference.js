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
  #inner;
  #tries;
  #wait;
  #clock;
  #counts;
  constructor(inner, tries, wait, clock, counts) {
    super();
    this.#inner = inner;
    this.#tries = tries;
    this.#wait = wait;
    this.#clock = clock;
    this.#counts = counts;
  }
  call(key) {
    for (let number = 0; number < this.#tries; number++) {
      if (number > 0) {
        this.#clock.sleep(this.#wait);
        this.#counts.add("retries", 1);
      }
      const answer = this.#inner.call(key);
      if (answer !== -1) return answer;
    }
    this.#counts.add("gaveup", 1);
    return -1;
  }
}

class Cache extends Service {
  #inner;
  #life;
  #clock;
  #counts;
  #kept = new Map(); // key -> { answer, arrived }
  constructor(inner, life, clock, counts) {
    super();
    this.#inner = inner;
    this.#life = life;
    this.#clock = clock;
    this.#counts = counts;
  }
  call(key) {
    const old = this.#kept.get(key);
    if (old && this.#clock.now() - old.arrived < this.#life) {
      this.#counts.add("hits", 1);
      return old.answer;
    }
    this.#counts.add("misses", 1);
    const answer = this.#inner.call(key);
    if (answer !== -1) {
      this.#kept.set(key, { answer, arrived: this.#clock.now() });
      return answer;
    }
    if (!old) return -1;
    this.#counts.add("stale", 1);
    return old.answer;
  }
}

class Timing extends Service {
  #inner;
  #clock;
  #counts;
  constructor(inner, clock, counts) {
    super();
    this.#inner = inner;
    this.#clock = clock;
    this.#counts = counts;
  }
  call(key) {
    const start = this.#clock.now();
    const answer = this.#inner.call(key);
    this.#counts.add("calls", 1);
    this.#counts.add("ms", this.#clock.now() - start);
    return answer;
  }
}

class Client extends Service {
  #outermost;
  constructor(service, tries, wait, life, clock, counts) {
    super();
    const retry = new Retry(service, tries, wait, clock, counts);
    const cache = new Cache(retry, life, clock, counts);
    this.#outermost = new Timing(cache, clock, counts);
  }
  call(key) {
    return this.#outermost.call(key);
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
