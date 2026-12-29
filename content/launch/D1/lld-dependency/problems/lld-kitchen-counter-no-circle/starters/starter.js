class ReadyListener {
  ready(number) {
    throw new Error("write ready in your class");
  }
}

class Kitchen {
  constructor(stoves) {} // TODO
  setListener(listener) {}
  cook(number, minutes) {}
  passTime(minutes) {}
  cooking() {
    return [];
  }
}

class Counter extends ReadyListener {
  constructor(kitchen) {
    super();
  }

  order(table, minutes) {
    return 0;
  }

  ready(number) {}
  served() {
    return [];
  }

  waiting(table) {
    return 0;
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
