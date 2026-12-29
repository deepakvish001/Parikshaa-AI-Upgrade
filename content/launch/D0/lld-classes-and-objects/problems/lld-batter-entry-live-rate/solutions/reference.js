class BatterEntry {
  #name;
  #balls = [];
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  addBall(runs) {
    this.#balls.push(runs);
  }
  correctBall(number, runs) {
    if (number < 1 || number > this.#balls.length) return false;
    this.#balls[number - 1] = runs;
    return true;
  }
  runs() {
    return this.#balls.reduce((sum, r) => sum + r, 0);
  }
  balls() {
    return this.#balls.length;
  }
  boundaries() {
    return this.#balls.filter((r) => r === 4 || r === 6).length;
  }
  strikeRate() {
    return this.balls() === 0 ? 0 : Math.floor((this.runs() * 100) / this.balls());
  }
  isFasterThan(other) {
    return this.strikeRate() > other.strikeRate();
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
