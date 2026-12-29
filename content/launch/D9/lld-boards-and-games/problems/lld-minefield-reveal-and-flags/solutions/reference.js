class Neighbours {
  // a list of cells, each [row, col]
  near(row, col) {
    throw new Error("write near in your class");
  }
}

class Watcher {
  opened(cells) {
    throw new Error("write opened in your class");
  }
  ended(state) {
    throw new Error("write ended in your class");
  }
}

class AllAround extends Neighbours {
  near(row, col) {
    const cells = [];
    for (const r of [-1, 0, 1]) {
      for (const c of [-1, 0, 1]) {
        if (r !== 0 || c !== 0) cells.push([row + r, col + c]);
      }
    }
    return cells;
  }
}

class Sides extends Neighbours {
  near(row, col) {
    return [[row - 1, col], [row, col - 1], [row, col + 1], [row + 1, col]];
  }
}

class MineBoard {
  #grid;
  #cols;
  #neighbours;
  #watchers = [];
  #mineCount;
  #flagCount = 0;
  #openCount = 0;
  #lost = false;
  constructor(rows, cols, mines, neighbours) {
    const closed = () => ({ mine: false, open: false, flag: false });
    this.#grid = Array.from({ length: rows }, () => Array.from({ length: cols }, closed));
    for (const [r, c] of mines) this.#grid[r][c].mine = true;
    this.#cols = cols;
    this.#mineCount = mines.length;
    this.#neighbours = neighbours;
  }
  addWatcher(watcher) {
    this.#watchers.push(watcher);
  }
  reveal(row, col) {
    const refused = this.#refusal(row, col);
    if (refused) return refused;
    const cell = this.#grid[row][col];
    if (cell.open) return "open";
    if (cell.flag) return "flagged";
    return this.#openFrom([[row, col]]);
  }
  flag(row, col) {
    const refused = this.#refusal(row, col);
    if (refused) return refused;
    const cell = this.#grid[row][col];
    if (cell.open) return "open";
    cell.flag = !cell.flag;
    this.#flagCount += cell.flag ? 1 : -1;
    return cell.flag ? "set" : "removed";
  }
  revealAround(row, col) {
    const refused = this.#refusal(row, col);
    if (refused) return refused;
    const near = this.#near(row, col);
    const flags = near.filter(([r, c]) => this.#grid[r][c].flag).length;
    const hidden = near.filter(([r, c]) => !this.#grid[r][c].open && !this.#grid[r][c].flag);
    if (!this.#grid[row][col].open || flags !== this.#number(row, col) || hidden.length === 0) return "wait";
    return this.#openFrom(hidden);
  }
  state() {
    if (this.#lost) return "lost";
    return this.#openCount + this.#mineCount === this.#grid.length * this.#cols ? "won" : "playing";
  }
  minesLeft() {
    return this.#mineCount - this.#flagCount;
  }
  show() {
    return this.#grid.map((cells, r) => cells.map((cell, c) => this.#sign(cell, r, c)).join(""));
  }
  #sign(cell, row, col) {
    if (!cell.open) return cell.flag ? "F" : "#";
    return cell.mine ? "*" : String(this.#number(row, col));
  }
  #refusal(row, col) {
    if (this.state() !== "playing") return "over";
    return this.#inside(row, col) ? null : "outside";
  }
  #inside(row, col) {
    return row >= 0 && row < this.#grid.length && col >= 0 && col < this.#cols;
  }
  #near(row, col) {
    return this.#neighbours.near(row, col).filter(([r, c]) => this.#inside(r, c));
  }
  #number(row, col) {
    return this.#near(row, col).filter(([r, c]) => this.#grid[r][c].mine).length;
  }
  #openFrom(cells) {
    const before = this.#openCount;
    const waiting = [...cells];
    while (waiting.length > 0) {
      const [r, c] = waiting.pop();
      const cell = this.#grid[r][c];
      if (cell.open || cell.flag) continue;
      cell.open = true;
      this.#openCount++;
      if (cell.mine) this.#lost = true;
      else if (this.#number(r, c) === 0) waiting.push(...this.#near(r, c));
    }
    this.#tell(this.#openCount - before);
    return this.#lost ? "boom" : "safe";
  }
  #tell(cells) {
    for (const watcher of this.#watchers) watcher.opened(cells);
    if (this.state() === "playing") return;
    for (const watcher of this.#watchers) watcher.ended(this.state());
  }
}

// ---- The program around your classes. ----
class Jumps extends Neighbours {
  near(row, col) {
    const steps = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    return steps.map(([r, c]) => [row + r, col + c]);
  }
}

const out = [];

class Diary extends Watcher {
  constructor(name, board) {
    super();
    this.name = name;
    this.board = board;
  }
  opened(cells) {
    out.push(`${this.name} opened ${cells} ${this.board.state()}`);
  }
  ended(state) {
    out.push(`${this.name} ended ${state}`);
  }
}

const near = { all: AllAround, sides: Sides, jumps: Jumps };
const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
let board = null;
for (const line of lines.slice(1)) {
  const [name, ...a] = line.trim().split(" ");
  const [x, y] = a.map(Number);
  if (name === "new") {
    const mines = [];
    for (let i = 4; i < a.length; i += 2) mines.push([Number(a[i]), Number(a[i + 1])]);
    board = new MineBoard(x, y, mines, new near[a[2]]());
  } else if (name === "watch") board.addWatcher(new Diary(a[0], board));
  else if (name === "reveal") out.push(board.reveal(x, y));
  else if (name === "flag") out.push(board.flag(x, y));
  else if (name === "around") out.push(board.revealAround(x, y));
  else if (name === "state") out.push(board.state());
  else if (name === "left") out.push(board.minesLeft());
  else out.push(...board.show());
}
console.log(out.join("\n"));
