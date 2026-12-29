class Plugin {
  name() {
    throw new Error("write name in your class");
  }
  change(amount) {
    throw new Error("write change in your class");
  }
  told(paid) {
    throw new Error("write told in your class");
  }
}

class NoPlugin extends Plugin {
  name() {
    return "none";
  }
  change(amount) {
    return amount;
  }
  told(paid) {}
}

class Slot {
  #plugin = new NoPlugin();
  put(plugin) {
    const before = this.#plugin;
    this.#plugin = plugin ?? new NoPlugin();
    return before;
  }
  take() {
    return this.put(null);
  }
  current() {
    return this.#plugin;
  }
}

class Till {
  #slot;
  #takings = 0;
  constructor(slot) {
    this.#slot = slot;
  }
  sell(amount) {
    const plugin = this.#slot.current();
    const paid = plugin.change(amount);
    this.#takings += paid;
    plugin.told(paid);
    return paid;
  }
  takings() {
    return this.#takings;
  }
}

// ---- The program around your classes. ----
const out = [];

class Off extends Plugin {
  #name;
  constructor(name, n) {
    super();
    this.#name = name;
    this.n = n;
  }
  name() {
    return this.#name;
  }
  change(amount) {
    return Math.max(0, amount - this.n);
  }
  told(paid) {
    out.push(`${this.#name} ${paid}`);
  }
}

class Half extends Off {
  constructor(name, n, slot) {
    super(name, n);
    this.slot = slot;
  }
  change(amount) {
    this.n -= 1;
    if (this.n === 0) this.slot.take();
    return Math.floor(amount / 2);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const slot = new Slot();
const tills = [];
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "till") tills.push(new Till(slot));
  else if (name === "off") out.push(slot.put(new Off(a, Number(b))).name());
  else if (name === "half") out.push(slot.put(new Half(a, Number(b), slot)).name());
  else if (name === "clear") out.push(slot.put(null).name());
  else if (name === "take") out.push(slot.take().name());
  else if (name === "who") out.push(slot.current().name());
  else if (name === "sell") out.push(tills[a - 1].sell(Number(b)));
  else out.push(tills[a - 1].takings());
}
console.log(out.join("\n"));
