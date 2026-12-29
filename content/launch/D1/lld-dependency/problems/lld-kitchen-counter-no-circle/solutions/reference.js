class ReadyListener {
  ready(number) {
    throw new Error("write ready in your class");
  }
}

class Kitchen {
  #stoves;
  #listener = null;
  #cooking = [];
  #queue = [];
  constructor(stoves) {
    this.#stoves = stoves;
  }
  setListener(listener) {
    this.#listener = listener;
  }
  cook(number, minutes) {
    this.#queue.push({ number, left: minutes });
    this.#start();
  }
  passTime(minutes) {
    for (let i = 0; i < minutes; i++) {
      for (const dish of this.#cooking) dish.left--;
      const done = this.#cooking.filter((dish) => dish.left === 0);
      this.#cooking = this.#cooking.filter((dish) => dish.left > 0);
      for (const dish of done) this.#listener?.ready(dish.number);
      this.#start();
    }
  }
  cooking() {
    return this.#cooking.map((dish) => dish.number);
  }
  #start() {
    while (this.#queue.length > 0 && this.#cooking.length < this.#stoves) this.#cooking.push(this.#queue.shift());
  }
}

class Counter extends ReadyListener {
  #kitchen;
  #last = 0;
  #lines = new Map();
  #tableOf = new Map();
  #served = [];
  constructor(kitchen) {
    super();
    this.#kitchen = kitchen;
  }
  order(table, minutes) {
    if (!this.#lines.has(table)) this.#lines.set(table, []);
    const line = this.#lines.get(table);
    line.push({ number: ++this.#last, minutes });
    if (line.length === 1) this.#give(table);
    return this.#last;
  }
  ready(number) {
    if (!this.#tableOf.has(number)) return;
    const table = this.#tableOf.get(number);
    this.#tableOf.delete(number);
    this.#served.push(number);
    this.#lines.get(table).shift();
    if (this.#lines.get(table).length > 0) this.#give(table);
  }
  served() {
    return [...this.#served];
  }
  waiting(table) {
    return this.#lines.get(table)?.length ?? 0;
  }
  #give(table) {
    const { number, minutes } = this.#lines.get(table)[0];
    this.#tableOf.set(number, table);
    this.#kitchen.cook(number, minutes);
  }
}

// ---- The program around your classes. ----
class Board extends ReadyListener {
  heard = [];
  constructor(following) {
    super();
    this.following = following;
  }
  ready(number) {
    this.heard.push(number);
    this.following.ready(number);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const show = (list) => out.push(list.join(" ") || "-");
let kitchen, counter, board, staff;
function open(stoves) {
  kitchen = new Kitchen(stoves);
  counter = new Counter(kitchen);
  kitchen.setListener(counter);
  board = new Board(counter);
  staff = 5000;
}
open(2);
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "open") open(Number(a));
  else if (name === "order") out.push(counter.order(a, Number(b)));
  else if (name === "waiting") out.push(counter.waiting(a));
  else if (name === "served") {
    const got = counter.served();
    show(got);
    got.length = 0;
  } else if (name === "pass") kitchen.passTime(Number(a));
  else if (name === "cooking") show(kitchen.cooking());
  else if (name === "staff") kitchen.cook(++staff, Number(a));
  else if (name === "board") {
    board = new Board(counter);
    kitchen.setListener(board);
  } else show(board.heard);
}
console.log(out.join("\n"));
