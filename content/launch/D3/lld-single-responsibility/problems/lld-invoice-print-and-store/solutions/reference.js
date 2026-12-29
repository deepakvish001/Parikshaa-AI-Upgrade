class Item {
  constructor(name, price, quantity) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }
}

class Printer {
  text(invoice) {
    throw new Error("write text in your class");
  }
}

class Invoice {
  #number;
  #items = [];
  constructor(number) {
    this.#number = number;
  }
  addItem(name, price, quantity) {
    this.#items.push(new Item(name, price, quantity));
  }
  number() {
    return this.#number;
  }
  items() {
    return [...this.#items];
  }
  total() {
    return this.#items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }
}

class PaperPrinter extends Printer {
  text(invoice) {
    const rows = invoice.items().map((i) => `${i.name} ${i.quantity}x${i.price}`).join(", ");
    return `bill ${invoice.number()}: ${rows || "empty"} = ${invoice.total()}`;
  }
}

class InvoiceStore {
  #printer;
  #texts = new Map();
  constructor(printer) {
    this.#printer = printer;
  }
  save(invoice) {
    this.#texts.set(invoice.number(), this.#printer.text(invoice));
  }
  find(number) {
    return this.#texts.get(number) ?? "none";
  }
}

// ---- The program around your classes. ----
class SmsPrinter extends Printer {
  text(invoice) {
    return `sms ${invoice.number()}: ${invoice.items().length} items, ${invoice.total()} rupees`;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const printers = { paper: new PaperPrinter(), sms: new SmsPrinter() };
const stores = { paper: new InvoiceStore(printers.paper), sms: new InvoiceStore(printers.sms) };
let invoice = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "open") invoice = new Invoice(Number(a[0]));
  else if (name === "item") invoice.addItem(a[0], Number(a[1]), Number(a[2]));
  else if (name === "total") out.push(invoice.total());
  else if (name === "save") stores[a[0]].save(invoice);
  else if (name === "find") out.push(stores[a[0]].find(Number(a[1])));
  else out.push(printers[name].text(invoice));
}
console.log(out.join("\n"));
