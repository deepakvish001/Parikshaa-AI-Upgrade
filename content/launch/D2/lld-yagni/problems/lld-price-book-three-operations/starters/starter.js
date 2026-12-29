class Disk {
  write(line) {
    throw new Error("write this method in your class");
  }
}

class PriceBook {
  // TODO: one line on the disk for each real change; keep only what is needed
  #disk;
  #prices = new Map();
  #queue = [];
  #hooks = [];
  constructor(disk) {
    this.#disk = disk;
  }

  set(name, price) {
    this.#prices.set(name, price);
    this.#disk.write(`set ${name} ${price}`);
    this.#changed("set", name);
  }

  get(name) {
    return this.#prices.get(name) ?? -1;
  }

  remove(name) {
    const known = this.#prices.delete(name);
    this.#disk.write(`remove ${name}`);
    this.#changed("remove", name);
    return known;
  }

  // Reads lines like "tea 10" from another program.
  importLines(lines) {
    for (const line of lines) {
      const [name, price] = line.split(" ");
      this.set(name, Number(price));
    }
  }

  // Copies everything that changed into another book.
  sync(other) {
    for (const name of this.#queue) {
      if (this.#prices.has(name)) other.set(name, this.#prices.get(name));
      else other.remove(name);
    }

    this.#queue = [];
  }

  // A hook is a function that hears about every change.
  addHook(hook) {
    this.#hooks.push(hook);
  }

  #changed(action, name) {
    this.#queue.push(name);
    this.#disk.write(`queue ${name}`);
    for (const hook of this.#hooks) hook(action, name);
  }
}

// ---- The program around your classes. ----
class LogDisk extends Disk {
  lines = [];
  write(line) {
    this.lines.push(line);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const disks = { a: new LogDisk(), b: new LogDisk() };
const books = { a: new PriceBook(disks.a), b: new PriceBook(disks.b) };
let shop = "a";
for (const row of rows.slice(1)) {
  const [command, name, price] = row.trim().split(" ");
  if (command === "shop") shop = name;
  else if (command === "set") books[shop].set(name, Number(price));
  else if (command === "get") out.push(books[shop].get(name));
  else if (command === "remove") out.push(books[shop].remove(name) ? "yes" : "no");
  else {
    out.push(disks[shop].lines.join(", ") || "-");
    disks[shop].lines = [];
  }
}

console.log(out.join("\n"));
