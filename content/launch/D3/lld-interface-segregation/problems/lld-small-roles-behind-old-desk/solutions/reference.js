// JavaScript has no interfaces. The roles are:
//   OldDesk (old and wide): stockOf(item), addStock(item, n), sell(item, n),
//                           exchange(back, out, n), clear(item)
//   Counter: count(item)   Receiver: receive(item, n)   Issuer: issue(item, n)

class DeskAdapter {
  #counter;
  #receiver;
  #issuer;
  constructor(counter, receiver, issuer) {
    this.#counter = counter;
    this.#receiver = receiver;
    this.#issuer = issuer;
  }
  stockOf(item) {
    return this.#counter.count(item);
  }
  addStock(item, n) {
    return this.#receiver.receive(item, n) ? this.stockOf(item) : -1;
  }
  sell(item, n) {
    return this.#issuer.issue(item, n) ? this.stockOf(item) : -1;
  }
  exchange(back, out, n) {
    return this.#issuer.issue(out, n) && this.#receiver.receive(back, n);
  }
  clear(item) {
    const there = this.stockOf(item);
    if (there > 0) this.#issuer.issue(item, there);
    return there;
  }
}

class RefillClerk {
  #counter;
  #receiver;
  #least;
  constructor(counter, receiver, least) {
    this.#counter = counter;
    this.#receiver = receiver;
    this.#least = least;
  }
  refill(item) {
    const missing = this.#least - this.#counter.count(item);
    return missing > 0 && this.#receiver.receive(item, missing) ? missing : 0;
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
