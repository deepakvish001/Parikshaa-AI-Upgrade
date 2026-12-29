class Squares {
  isFree(row, col) {
    throw new Error("write isFree in your class");
  }
}

class Piece {
  letter() {
    throw new Error("write letter in your class");
  }
  reaches(squares, fromRow, fromCol, toRow, toCol) {
    throw new Error("write reaches in your class");
  }
  after(fromRow, fromCol, toRow, toCol) {
    return this;
  }
}

class Elephant extends Piece {
  letter() {
    return "e";
  }
  reaches(squares, fromRow, fromCol, toRow, toCol) {
    if (fromRow !== toRow && fromCol !== toCol) return false;
    const steps = Math.abs(toRow - fromRow) + Math.abs(toCol - fromCol);
    const down = Math.sign(toRow - fromRow);
    const right = Math.sign(toCol - fromCol);
    for (let i = 1; i < steps; i++) {
      if (!squares.isFree(fromRow + i * down, fromCol + i * right)) return false;
    }
    return true;
  }
}

class Horse extends Piece {
  letter() {
    return "h";
  }
  reaches(squares, fromRow, fromCol, toRow, toCol) {
    return Math.abs(toRow - fromRow) * Math.abs(toCol - fromCol) === 2;
  }
}

class Camel extends Piece {
  #canLeap;
  constructor(canLeap = true) {
    super();
    this.#canLeap = canLeap;
  }
  static #isLeap(down, right) {
    return down * right === 0 && down + right === 3;
  }
  letter() {
    return "c";
  }
  reaches(squares, fromRow, fromCol, toRow, toCol) {
    const down = Math.abs(toRow - fromRow);
    const right = Math.abs(toCol - fromCol);
    return Math.max(down, right) === 1 || (this.#canLeap && Camel.#isLeap(down, right));
  }
  after(fromRow, fromCol, toRow, toCol) {
    return Camel.#isLeap(Math.abs(toRow - fromRow), Math.abs(toCol - fromCol)) ? new Camel(false) : this;
  }
}

class Board extends Squares {
  #grid; // null or { side, piece }
  #done = [];
  #undone = [];
  constructor(size) {
    super();
    this.#grid = Array.from({ length: size }, () => Array(size).fill(null));
  }
  isFree(row, col) {
    return this.#grid[row][col] === null;
  }
  #turn() {
    return this.#done.length % 2 === 0 ? "white" : "black";
  }
  place(row, col, side, piece) {
    if (!this.isFree(row, col)) return false;
    this.#grid[row][col] = { side, piece };
    return true;
  }
  at(row, col) {
    if (this.isFree(row, col)) return ".";
    const { side, piece } = this.#grid[row][col];
    return side === "white" ? piece.letter().toUpperCase() : piece.letter();
  }
  move(fromRow, fromCol, toRow, toCol) {
    const before = this.#grid[fromRow][fromCol];
    const taken = this.#grid[toRow][toCol];
    if (before === null) return "empty";
    if (before.side !== this.#turn()) return "turn";
    if (taken !== null && taken.side === before.side) return "own";
    if (!before.piece.reaches(this, fromRow, fromCol, toRow, toCol)) return "no";
    const after = { side: before.side, piece: before.piece.after(fromRow, fromCol, toRow, toCol) };
    this.#make({ from: [fromRow, fromCol], to: [toRow, toCol], before, after, taken });
    this.#undone = [];
    return taken === null ? "ok" : "took";
  }
  #put([row, col], owned) {
    this.#grid[row][col] = owned;
  }
  #make(move) {
    this.#put(move.from, null);
    this.#put(move.to, move.after);
    this.#done.push(move);
  }
  undo() {
    if (this.#done.length === 0) return false;
    const move = this.#done.pop();
    this.#put(move.to, move.taken);
    this.#put(move.from, move.before);
    this.#undone.push(move);
    return true;
  }
  redo() {
    if (this.#undone.length === 0) return false;
    this.#make(this.#undone.pop());
    return true;
  }
  taken(side) {
    return this.#done.filter((m) => m.taken !== null && m.after.side === side).map((m) => m.taken.piece.letter());
  }
}

// ---- The program around your classes. ----
class Runner extends Piece {
  constructor(breath) {
    super();
    this.breath = breath;
  }
  letter() {
    return "r";
  }
  reaches(squares, fromRow, fromCol, toRow, toCol) {
    return this.breath > 0 && Math.abs(toRow - fromRow) === 1 && Math.abs(toCol - fromCol) === 1;
  }
  after() {
    return new Runner(this.breath - 1);
  }
}

const kinds = { elephant: () => new Elephant(), horse: () => new Horse(), camel: () => new Camel(), runner: () => new Runner(3) };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let board = null;
let size = 0;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "board") {
    size = Number(a[0]);
    board = new Board(size);
  } else if (name === "place") out.push(board.place(Number(a[0]), Number(a[1]), a[2], kinds[a[3]]()) ? "yes" : "no");
  else if (name === "move") out.push(board.move(...a.map(Number)));
  else if (name === "taken") out.push(board.taken(a[0]).join(" ") || "-");
  else if (name === "show") {
    const lines = [];
    for (let r = 0; r < size; r++) {
      let text = "";
      for (let c = 0; c < size; c++) text += board.at(r, c);
      lines.push(text);
    }
    out.push(lines.join("/"));
  } else out.push((name === "undo" ? board.undo() : board.redo()) ? "yes" : "no");
}
console.log(out.join("\n"));
