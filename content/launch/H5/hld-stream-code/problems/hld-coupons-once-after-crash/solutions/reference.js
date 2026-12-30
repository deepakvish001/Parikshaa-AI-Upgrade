class Worker {
  constructor(log, store) {
    this.log = log;
    this.store = store;
  }

  run() {
    const { log, store } = this;
    let offset = store.load("#offset");
    for (let message = log.read(offset); message !== null; message = log.read(offset)) {
      offset += 1;
      const last = `#last ${message.desk}`;
      const changes = { "#offset": offset };
      if (message.number > store.load(last)) Object.assign(changes, { [last]: message.number }, this.effect(message));
      store.save(changes);
    }
  }

  /** The new numbers after an order that is no repeat; nothing is saved here. */
  effect({ kind, student, giver, taker, n }) {
    const { store } = this;
    if (kind === "add") return { [student]: store.load(student) + n };
    const have = store.load(giver);
    if (have < n) return { "#refused": store.load("#refused") + 1 };
    return { [giver]: have - n, [taker]: store.load(taker) + n };
  }
}

// ---- The program around your class: the log, the store and the crashes. ----
class Crash extends Error {}

class Log {
  constructor() {
    Object.assign(this, { messages: [], crashes: new Set(), reads: 0 });
  }

  /** { desk, number, kind: "add", student, n } or { desk, number, kind: "give", giver, taker, n }; null after the last. */
  read(offset) {
    this.reads += 1;
    if (this.crashes.has(`r${this.reads}`)) throw new Crash();
    return this.messages[offset] ?? null;
  }
}

class Store {
  constructor() {
    Object.assign(this, { numbers: new Map(), crashes: new Set(), saves: 0 });
  }

  load(name) {
    return this.numbers.get(name) ?? 0;
  }

  /** changes is an object: { name: number, ... } */
  save(changes) {
    const rows = Object.entries(changes);
    if (rows.length > 4) {
      console.log("save too large");
      process.exit(0);
    }
    this.saves += 1;
    if (this.crashes.has(`b${this.saves}`)) throw new Crash();
    for (const [name, number] of rows) this.numbers.set(name, number);
    if (this.crashes.has(`a${this.saves}`)) throw new Crash();
  }
}

function read([desk, number, kind, ...w]) {
  const n = Number(w.pop());
  const names = kind === "add" ? { student: w[0] } : { giver: w[0], taker: w[1] };
  return { desk, number: Number(number), kind, ...names, n };
}

/** Workers, one after another, until one comes to its end without a crash. */
function work(log, store) {
  for (;;) {
    try {
      return new Worker(log, store).run();
    } catch (e) {
      if (!(e instanceof Crash)) throw e;
    }
  }
}

function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const log = new Log();
  const store = new Store();
  for (const line of lines) {
    const [kind, ...w] = line.split(" ");
    if (kind === "msg") {
      log.messages.push(read(w));
    } else if (kind === "work") {
      log.crashes = store.crashes = new Set(w);
      log.reads = store.saves = 0;
      work(log, store);
    } else {
      const names = [...store.numbers.keys()].filter((name) => name[0] !== "#" && store.load(name) !== 0).sort();
      const students = names.map((name) => `${name} ${store.load(name)}`);
      console.log([...students, "refused", store.load("#refused")].join(" "));
    }
  }
}

main();
