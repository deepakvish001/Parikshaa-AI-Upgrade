class Exhibit {
  name() {
    throw new Error("write name in your class");
  }

  value() {
    throw new Error("write value in your class");
  }
}

class Museum {
  // TODO: a class of your own for a room may help
  openRoom(name, places) {
    return false;
  }

  show(exhibit, room, lastDay) {
    return false;
  }

  move(exhibitName, room) {
    return false;
  }

  value(room) {
    return 0;
  }

  endDay(day) {
    return [];
  }

  closeRoom(name) {
    return [];
  }
}

// ---- The program around your class. ----
class Piece extends Exhibit {
  constructor(name, price) {
    super();
    this.label = name;
    this.price = price;
  }

  name() {
    return this.label;
  }

  value() {
    return this.price;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const pieces = new Map();
const museum = new Museum();
const yes = (answer) => out.push(answer ? "yes" : "no");
const home = (back) => out.push(back.map((e) => (pieces.get(e.name()) === e ? e.name() : "copy")).join(" ") || "-");
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  const piece = pieces.get(a);
  if (name === "piece") {
    if (piece) out.push("taken");
    else pieces.set(a, new Piece(a, Number(b)));
  } else if ((name === "price" || name === "show") && !piece) out.push("unknown");
  else if (name === "price") piece.price = Number(b);
  else if (name === "open") yes(museum.openRoom(a, Number(b)));
  else if (name === "show") yes(museum.show(piece, b, Number(c)));
  else if (name === "move") yes(museum.move(a, b));
  else if (name === "value") out.push(museum.value(a));
  else if (name === "day") home(museum.endDay(Number(a)));
  else home(museum.closeRoom(a));
}

console.log(out.join("\n"));
