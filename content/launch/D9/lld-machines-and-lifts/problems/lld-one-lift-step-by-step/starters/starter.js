class Panel {
  opened(lift, floor) {
    throw new Error("write opened in your class");
  }
}

class Lift {
  constructor(top, start) {} // TODO
  floor() {
    return 0;
  }

  direction() {
    return "";
  }

  waiting() {
    return [];
  }

  addPanel(panel) {}
  press(floor) {
    return false;
  }

  call(floor, direction) {
    return false;
  }

  step() {
    return "";
  }
}

// ---- The program around your classes. ----
const out = [];

class Board extends Panel {
  constructor(name) {
    super();
    this.name = name;
  }

  opened(lift, floor) {
    out.push(`${this.name} ${floor}`);
  }
}

class Robot extends Panel {
  constructor(from, to) {
    super();
    this.from = from;
    this.to = to;
  }

  opened(lift, floor) {
    if (floor === this.from) lift.press(this.to);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const lifts = [];
let lift = null;
for (const row of rows.slice(1)) {
  const [name, x, y] = row.trim().split(" ");
  const a = Number(x);
  if (name === "new") {
    lift = new Lift(a, Number(y));
    lifts.push(lift);
  } else if (name === "use") lift = lifts[a - 1];
  else if (name === "press") out.push(lift.press(a) ? "yes" : "no");
  else if (name === "call") out.push(lift.call(a, y) ? "yes" : "no");
  else if (name === "board") lift.addPanel(new Board(x));
  else if (name === "robot") lift.addPanel(new Robot(a, Number(y)));
  else if (name === "step") {
    const word = lift.step();
    out.push(`${word} ${lift.floor()}`);
  } else if (name === "waiting") {
    const floors = lift.waiting();
    out.push(floors.join(" ") || "-");
    floors.length = 0;
  } else {
    for (let k = name === "go" ? a : 0; k > 0; k--) lift.step();
    out.push(`${lift.floor()} ${lift.direction()}`);
  }
}

console.log(out.join("\n"));
