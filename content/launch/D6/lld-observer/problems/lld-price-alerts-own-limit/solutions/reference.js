class PriceWatcher {
  priceChanged(item, price) {
    throw new Error("write priceChanged in your class");
  }
}

class Outbox {
  send(name, item, price) {
    throw new Error("write send in your class");
  }
}

class LimitAlert extends PriceWatcher {
  #name;
  #limit;
  #outbox;
  #low = new Set();
  constructor(name, limit, outbox) {
    super();
    this.#name = name;
    this.#limit = limit;
    this.#outbox = outbox;
  }
  priceChanged(item, price) {
    if (price > this.#limit) this.#low.delete(item);
    else if (!this.#low.has(item)) {
      this.#low.add(item);
      this.#outbox.send(this.#name, item, price);
    }
  }
}

class PriceBoard {
  #prices = new Map();
  #watchers = new Map();
  watch(item, watcher) {
    if (!this.#watchers.has(item)) this.#watchers.set(item, []);
    const list = this.#watchers.get(item);
    if (list.includes(watcher)) return false;
    list.push(watcher);
    return true;
  }
  unwatch(item, watcher) {
    const list = this.#watchers.get(item) ?? [];
    const at = list.indexOf(watcher);
    if (at < 0) return false;
    list.splice(at, 1);
    return true;
  }
  setPrice(item, price) {
    if (this.#prices.get(item) === price) return false;
    this.#prices.set(item, price);
    for (const w of this.#watchers.get(item) ?? []) w.priceChanged(item, price);
    return true;
  }
}

// ---- The program around your classes. ----
class Notes extends Outbox {
  sent = [];
  send(name, item, price) {
    this.sent.push(`${name}:${item}:${price}`);
  }
}

class Echo extends PriceWatcher {
  constructor(name, outbox) {
    super();
    this.name = name;
    this.outbox = outbox;
  }
  priceChanged(item, price) {
    this.outbox.send(this.name, item, price);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const board = new PriceBoard();
const notes = new Notes();
const people = new Map();
for (const row of rows.slice(1)) {
  const [command, a, b] = row.trim().split(" ");
  if (command === "limit") people.set(a, new LimitAlert(a, Number(b), notes));
  else if (command === "echo") people.set(a, new Echo(a, notes));
  else if (command === "watch") out.push(board.watch(b, people.get(a)) ? "yes" : "no");
  else if (command === "unwatch") out.push(board.unwatch(b, people.get(a)) ? "yes" : "no");
  else {
    notes.sent.length = 0;
    const words = board.setPrice(a, Number(b)) ? [] : ["same"];
    out.push([...words, ...notes.sent].join(" ") || "-");
  }
}
console.log(out.join("\n"));
