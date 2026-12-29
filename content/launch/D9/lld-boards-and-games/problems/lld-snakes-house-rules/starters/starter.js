class HouseRule {
  move(at, roll, to) {
    return to;
  }

  again(roll, square) {
    return false;
  }
}

class StartWith extends HouseRule {
  constructor(number) {
    super(); // TODO
  }
}

class Bounce extends HouseRule {
  constructor(last) {
    super();
  }
}

class RollAgain extends HouseRule {
  constructor(number) {
    super();
  }
}

class Game {
  constructor(last, names) {}
  addJump(start, end) {
    return false;
  }

  addRule(rule) {}
  roll(number) {
    return 0;
  }

  where(name) {
    return 0;
  }

  turn() {
    return "";
  }

  winner() {
    return "";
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
