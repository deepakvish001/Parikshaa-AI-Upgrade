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
    return []; // TODO
  }
}

class Sides extends Neighbours {
  near(row, col) {
    return [];
  }
}

class MineBoard {
  constructor(rows, cols, mines, neighbours) {}
  reveal(row, col) {
    return "";
  }

  flag(row, col) {
    return "";
  }

  revealAround(row, col) {
    return "";
  }

  state() {
    return "";
  }

  minesLeft() {
    return 0;
  }

  show() {
    return [];
  }

  addWatcher(watcher) {}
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
