class Disk {
  write(line) {
    throw new Error("write this method in your class");
  }
}

class PriceBook {
  #disk;
  #prices = new Map();
  constructor(disk) {
    this.#disk = disk;
  }
  set(name, price) {
    if (this.#prices.get(name) === price) return;
    this.#prices.set(name, price);
    this.#disk.write(`set ${name} ${price}`);
  }
  get(name) {
    return this.#prices.get(name) ?? -1;
  }
  remove(name) {
    if (!this.#prices.delete(name)) return false;
    this.#disk.write(`remove ${name}`);
    return true;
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
