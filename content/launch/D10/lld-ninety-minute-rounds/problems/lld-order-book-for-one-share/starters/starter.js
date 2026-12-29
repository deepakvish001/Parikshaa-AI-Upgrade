class Terms {
  mayStart(wanted, available) {
    throw new Error("write mayStart in your class");
  }

  restWaits() {
    throw new Error("write restWaits in your class");
  }
}

class Tape {
  trade(buyId, sellId, price, quantity) {
    throw new Error("write trade in your class");
  }
}

class Stay extends Terms {
  mayStart(wanted, available) {
    return false; // TODO
  }

  restWaits() {
    return false;
  }
}

class NowOnly extends Terms {
  mayStart(wanted, available) {
    return false;
  }

  restWaits() {
    return false;
  }
}

class AllNow extends Terms {
  mayStart(wanted, available) {
    return false;
  }

  restWaits() {
    return false;
  }
}

class OrderBook {
  constructor(tape) {}
  buy(id, price, quantity, terms) {
    return 0;
  }

  sell(id, price, quantity, terms) {
    return 0;
  }

  left(id) {
    return 0;
  }

  cancel(id) {
    return 0;
  }

  change(id, quantity) {
    return false;
  }

  bids() {
    return [];
  }

  asks() {
    return [];
  }
}

// ---- The program around your classes. ----
class AtLeast extends Terms {
  constructor(least) {
    super();
    this.least = least;
  }

  mayStart(wanted, available) {
    return available >= Math.min(this.least, wanted);
  }

  restWaits() {
    return true;
  }
}

class Paper extends Tape {
  lines = [];
  trade(buyId, sellId, price, quantity) {
    this.lines.push(`${buyId}:${sellId}:${price}:${quantity}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const papers = [new Paper(), new Paper()];
const books = papers.map((p) => new OrderBook(p));
const kinds = { stay: Stay, now: NowOnly, all: AllNow, least: AtLeast };
let k = 0;
for (const row of rows.slice(1)) {
  const [name, id, a, b, how, n] = row.trim().split(" ");
  const book = books[k];
  if (name === "share") k = Number(id) - 1;
  else if (name === "buy" || name === "sell") out.push(book[name](id, Number(a), Number(b), new kinds[how](Number(n))));
  else if (name === "change") out.push(book.change(id, Number(a)) ? "yes" : "no");
  else if (name === "left" || name === "cancel") out.push(book[name](id));
  else out.push((name === "tape" ? papers[k].lines.splice(0) : book[name]()).join(" ") || "-");
}

console.log(out.join("\n"));
