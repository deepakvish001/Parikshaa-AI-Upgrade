class Player {
  choose(cells) {
    throw new Error("write choose in your class");
  }
}

class Nearest extends Player {
  #target;
  constructor(target) {
    super();
    this.#target = target;
  }
  choose(cells) {
    let best = -1;
    cells.forEach((c, i) => {
      if (c !== ".") return;
      if (best < 0 || Math.abs(i - this.#target) < Math.abs(best - this.#target)) best = i;
    });
    return best;
  }
}

class Game {
  #size;
  #need;
  #marks;
  #cells;
  #players = new Map();
  #moves = 0;
  #winner = "-";
  #over = false;
  constructor(size, need, marks) {
    this.#size = size;
    this.#need = need;
    this.#marks = [...marks];
    this.#cells = new Array(size * size).fill(".");
  }
  seat(mark, player) {
    this.#players.set(mark, player);
  }
  step() {
    if (this.#over) return "over";
    const mark = this.turn();
    if (!this.#players.has(mark)) return "nobody";
    const cell = this.#players.get(mark).choose([...this.#cells]);
    if (this.#cells[cell] !== ".") return "refused";
    this.#cells[cell] = mark;
    this.#moves++;
    if (this.#hasLine(cell, mark)) {
      this.#winner = mark;
      this.#over = true;
      return "win";
    }
    this.#over = this.#moves === this.#cells.length;
    return this.#over ? "draw" : "ok";
  }
  turn() {
    return this.#over ? "-" : this.#marks[this.#moves % this.#marks.length];
  }
  winner() {
    return this.#winner;
  }
  rows() {
    const n = this.#size;
    return Array.from({ length: n }, (_, r) => this.#cells.slice(r * n, r * n + n).join(""));
  }
  #hasLine(cell, mark) {
    const ways = [[0, 1], [1, 0], [1, 1], [1, -1]];
    return ways.some(([dr, dc]) => 1 + this.#run(cell, dr, dc, mark) + this.#run(cell, -dr, -dc, mark) >= this.#need);
  }
  #run(cell, dr, dc, mark) {
    const n = this.#size;
    let r = Math.floor(cell / n) + dr;
    let c = (cell % n) + dc;
    let length = 0;
    while (r >= 0 && r < n && c >= 0 && c < n && this.#cells[r * n + c] === mark) {
      length++;
      r += dr;
      c += dc;
    }
    return length;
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
