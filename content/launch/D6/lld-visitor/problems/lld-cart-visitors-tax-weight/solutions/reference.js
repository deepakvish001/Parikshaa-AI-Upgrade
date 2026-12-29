class Visitor {
  visitBook(book) {}
  visitFruit(fruit) {}
  visitLamp(lamp) {}
}

class Book {
  constructor(name, price, pages) {
    Object.assign(this, { name, price, pages });
  }
  accept(visitor) {
    visitor.visitBook(this);
  }
}

class Fruit {
  constructor(name, perKilo, grams) {
    Object.assign(this, { name, perKilo, grams });
  }
  accept(visitor) {
    visitor.visitFruit(this);
  }
}

class Lamp {
  constructor(name, price, grams, watts) {
    Object.assign(this, { name, price, grams, watts });
  }
  accept(visitor) {
    visitor.visitLamp(this);
  }
}

class Cart {
  #items = [];
  add(item) {
    this.#items.push(item);
  }
  visit(visitor) {
    for (const item of this.#items) item.accept(visitor);
  }
}

class TaxVisitor extends Visitor {
  #total = 0;
  visitBook(book) {}
  visitFruit(fruit) {
    const cost = Math.floor((fruit.perKilo * fruit.grams) / 1000);
    this.#total += Math.floor((cost * 5) / 100);
  }
  visitLamp(lamp) {
    this.#total += Math.floor((lamp.price * 18) / 100);
  }
  total() {
    return this.#total;
  }
}

class WeightVisitor extends Visitor {
  #total = 0;
  visitBook(book) {
    this.#total += 100 + 3 * book.pages;
  }
  visitFruit(fruit) {
    this.#total += fruit.grams;
  }
  visitLamp(lamp) {
    this.#total += lamp.grams;
  }
  total() {
    return this.#total;
  }
}

class LabelVisitor extends Visitor {
  #labels = [];
  visitBook(book) {
    this.#labels.push(`book:${book.name}`);
  }
  visitFruit(fruit) {
    this.#labels.push(`fruit:${fruit.name}:${fruit.grams}g`);
  }
  visitLamp(lamp) {
    this.#labels.push(`lamp:${lamp.name}:${lamp.watts}w`);
  }
  labels() {
    return [...this.#labels];
  }
}

// ---- The program around your classes. ----
class CostVisitor extends Visitor {
  sum = 0;
  visitBook(book) {
    this.sum += book.price;
  }
  visitFruit(fruit) {
    this.sum += Math.floor((fruit.perKilo * fruit.grams) / 1000);
  }
  visitLamp(lamp) {
    this.sum += lamp.price;
  }
  total() {
    return this.sum;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const goods = { book: Book, fruit: Fruit, lamp: Lamp };
const totals = { tax: TaxVisitor, weight: WeightVisitor, cost: CostVisitor };
let cart = new Cart();
const carts = new Map([["main", cart]]);
for (const row of rows.slice(1)) {
  const [word, name, ...rest] = row.trim().split(" ");
  if (word === "cart") {
    if (!carts.has(name)) carts.set(name, new Cart());
    cart = carts.get(name);
  } else if (word in goods) {
    cart.add(new goods[word](name, ...rest.map(Number)));
  } else if (word in totals) {
    const visitor = new totals[word]();
    cart.visit(visitor);
    out.push(visitor.total());
  } else if (word === "truck") {
    const visitor = new WeightVisitor();
    for (const one of carts.values()) one.visit(visitor);
    out.push(visitor.total());
  } else {
    const visitor = new LabelVisitor();
    cart.visit(visitor);
    visitor.labels().push("scribble"); // the caller's own list
    out.push(visitor.labels().join(" ") || "-");
  }
}
console.log(out.join("\n"));
