// JavaScript has no interfaces. The roles are:
//   OldDesk (old and wide): stockOf(item), addStock(item, n), sell(item, n),
//                           exchange(back, out, n), clear(item)
//   Counter: count(item)   Receiver: receive(item, n)   Issuer: issue(item, n)

/** The old desk of today: it keeps books of its own. */
class DeskAdapter {
  #books = new Map();
  constructor(counter, receiver, issuer) {}
  stockOf(item) {
    return this.#books.get(item) ?? 0;
  }

  addStock(item, n) {
    this.#books.set(item, this.stockOf(item) + n);
    return this.stockOf(item);
  }

  sell(item, n) {
    if (this.stockOf(item) < n) return -1;
    return this.addStock(item, -n);
  }

  exchange(back, out, n) {
    if (this.sell(out, n) < 0) return false;
    this.addStock(back, n);
    return true;
  }

  clear(item) {
    const there = this.stockOf(item);
    this.#books.delete(item);
    return there;
  }
}

class RefillClerk {
  constructor(counter, receiver, least) {} // TODO
  refill(item) {
    return 0;
  }
}

// ---- The program around your classes. ----
class Shelf {
  pieces = new Map();
  constructor(room) {
    this.room = room;
  }

  count(item) {
    return this.pieces.get(item) ?? 0;
  }

  receive(item, n) {
    if (n > this.room) return false;
    this.room -= n;
    this.pieces.set(item, this.count(item) + n);
    return true;
  }

  issue(item, n) {
    if (n > this.count(item)) return false;
    this.room += n;
    this.pieces.set(item, this.count(item) - n);
    return true;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let shelf, desk, clerk, diary;
const word = (done) => (done ? "ok" : "no");
function open(room, least) {
  const mine = new Shelf(room);
  const notes = [];
  const counter = { count: (item) => mine.count(item) };
  const receiver = { receive: (item, n) => mine.receive(item, n) && notes.push(`in:${item}:${n}`) > 0 };
  const issuer = { issue: (item, n) => mine.issue(item, n) && notes.push(`out:${item}:${n}`) > 0 };
  shelf = mine;
  diary = notes;
  desk = new DeskAdapter(counter, receiver, issuer);
  clerk = new RefillClerk(counter, receiver, least);
}

for (const row of rows.slice(1)) {
  const [what, a, b, c] = row.trim().split(" ");
  if (what === "shelf") open(Number(a), Number(b));
  else if (what === "stockof") out.push(desk.stockOf(a));
  else if (what === "add") out.push(desk.addStock(a, Number(b)));
  else if (what === "sell") out.push(desk.sell(a, Number(b)));
  else if (what === "exchange") out.push(word(desk.exchange(a, b, Number(c))));
  else if (what === "clear") out.push(desk.clear(a));
  else if (what === "count") out.push(shelf.count(a));
  else if (what === "receive") out.push(word(shelf.receive(a, Number(b))));
  else if (what === "issue") out.push(word(shelf.issue(a, Number(b))));
  else if (what === "refill") out.push(clerk.refill(a));
  else out.push(diary.splice(0).join(" ") || "-");
}

console.log(out.join("\n"));
