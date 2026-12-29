class BatterEntry {
  constructor(name) {} // TODO
  name() {
    return "";
  }

  addBall(runs) {}
  correctBall(number, runs) {
    return false;
  }

  runs() {
    return 0;
  }

  balls() {
    return 0;
  }

  boundaries() {
    return 0;
  }

  strikeRate() {
    return 0;
  }

  isFasterThan(other) {
    return false;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const board = new Map();
for (const row of rows.slice(1)) {
  const [command, who, a, b] = row.trim().split(" ");
  const e = board.get(who);
  if (command === "batter") board.set(who, new BatterEntry(who));
  else if (command === "ball") e.addBall(Number(a));
  else if (command === "fix") out.push(e.correctBall(Number(a), Number(b)) ? "fixed" : "refused");
  else if (command === "card") out.push([e.name(), e.runs(), e.balls(), e.boundaries(), e.strikeRate()].join(" "));
  else out.push(e.isFasterThan(board.get(a)) ? "yes" : "no");
}

console.log(out.join("\n"));
