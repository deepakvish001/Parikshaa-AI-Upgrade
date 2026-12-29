class Player {
  choose(cells) {
    throw new Error("write choose in your class");
  }
}

class Nearest extends Player {
  constructor(target) {
    super(); // TODO
  }

  choose(cells) {
    return 0;
  }
}

class Game {
  constructor(size, need, marks) {}
  seat(mark, player) {}
  step() {
    return "";
  }

  turn() {
    return "";
  }

  winner() {
    return "";
  }

  rows() {
    return [];
  }
}

// ---- The program around your classes. ----
class Script extends Player {
  constructor(wishes) {
    super();
    this.wishes = wishes;
  }

  choose(cells) {
    return this.wishes.length ? this.wishes.shift() : -1;
  }
}

class Scribbler extends Player {
  constructor(mark) {
    super();
    this.mark = mark;
  }

  choose(cells) {
    const last = cells.lastIndexOf(".");
    cells.fill(this.mark);
    return last;
  }
}

const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const games = new Map();
for (const row of lines.slice(1)) {
  const [name, g, ...a] = row.trim().split(" ");
  const game = games.get(g);
  if (name === "game") games.set(g, new Game(Number(a[0]), Number(a[1]), a.slice(3)));
  else if (name === "near") game.seat(a[0], new Nearest(Number(a[1])));
  else if (name === "script") game.seat(a[0], new Script(a.slice(2).map(Number)));
  else if (name === "scribble") game.seat(a[0], new Scribbler(a[0]));
  else if (name === "play") out.push(Array.from({ length: Number(a[0]) }, () => game.step()).join(" "));
  else if (name === "turn") out.push(game.turn());
  else if (name === "winner") out.push(game.winner());
  else out.push(game.rows().join(" "));
}

console.log(out.join("\n"));
