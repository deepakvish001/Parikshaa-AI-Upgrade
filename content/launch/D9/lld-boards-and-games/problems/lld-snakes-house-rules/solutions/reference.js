class HouseRule {
  move(at, roll, to) {
    return to;
  }
  again(roll, square) {
    return false;
  }
}

class StartWith extends HouseRule {
  #number;
  constructor(number) {
    super();
    this.#number = number;
  }
  move(at, roll, to) {
    return at === 0 && roll !== this.#number ? at : to;
  }
}

class Bounce extends HouseRule {
  #last;
  constructor(last) {
    super();
    this.#last = last;
  }
  move(at, roll, to) {
    return to > this.#last ? 2 * this.#last - to : to;
  }
}

class RollAgain extends HouseRule {
  #number;
  constructor(number) {
    super();
    this.#number = number;
  }
  again(roll, square) {
    return roll === this.#number;
  }
}

class Game {
  #last;
  #names;
  #squares;
  #jumps = new Map();
  #rules = [];
  #next = 0;
  #winner = "-";
  constructor(last, names) {
    this.#last = last;
    this.#names = [...names];
    this.#squares = new Map(names.map((name) => [name, 0]));
  }
  addJump(start, end) {
    if (start < 1 || start >= this.#last || end < 1 || end > this.#last) return false;
    if (start === end || this.#jumps.has(start)) return false;
    this.#jumps.set(start, end);
    return true;
  }
  addRule(rule) {
    this.#rules.push(rule);
  }
  roll(number) {
    if (this.#winner !== "-") return -1;
    const name = this.turn();
    const square = this.#target(this.#squares.get(name), number);
    this.#squares.set(name, square);
    if (square === this.#last) this.#winner = name;
    else if (!this.#rules.some((rule) => rule.again(number, square))) this.#next = (this.#next + 1) % this.#names.length;
    return square;
  }
  where(name) {
    return this.#squares.get(name);
  }
  turn() {
    return this.#winner === "-" ? this.#names[this.#next] : "-";
  }
  winner() {
    return this.#winner;
  }
  #target(at, number) {
    const to = this.#rules.reduce((square, rule) => rule.move(at, number, square), at + number);
    if (to > this.#last || to === at) return at;
    return this.#jumps.get(to) ?? to;
  }
}

// ---- The program around your classes. ----
class Slip extends HouseRule {
  constructor(step) {
    super();
    this.step = step;
  }
  move(at, roll, to) {
    return to > 0 && to % this.step === 0 ? to - 1 : to;
  }
}

class Rest extends HouseRule {
  constructor(square) {
    super();
    this.square = square;
  }
  again(roll, square) {
    return square === this.square;
  }
}

const kinds = { start: StartWith, bounce: Bounce, again: RollAgain, slip: Slip, rest: Rest };
const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const games = new Map();
for (const row of lines.slice(1)) {
  const [name, g, ...a] = row.trim().split(" ");
  const game = games.get(g);
  if (name === "game") games.set(g, new Game(Number(a[0]), a.slice(2)));
  else if (name === "jump") out.push(game.addJump(Number(a[0]), Number(a[1])) ? "yes" : "no");
  else if (kinds[name]) game.addRule(new kinds[name](Number(a[0])));
  else if (name === "roll") out.push(a.slice(1).map((d) => game.roll(Number(d))).join(" "));
  else if (name === "where") out.push(game.where(a[0]));
  else out.push(name === "turn" ? game.turn() : game.winner());
}
console.log(out.join("\n"));
