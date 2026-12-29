class Piece {
  side() {
    throw new Error("write side in your class");
  }
  moves(board, row, col) {
    throw new Error("write moves in your class");
  }
}

class Board {
  #rows;
  #cols;
  #pieces = new Map();
  constructor(rows, cols) {
    this.#rows = rows;
    this.#cols = cols;
  }
  #inside(row, col) {
    return 1 <= row && row <= this.#rows && 1 <= col && col <= this.#cols;
  }
  put(piece, row, col) {
    if (!this.#inside(row, col) || this.at(row, col) !== null) return false;
    this.#pieces.set(`${row}:${col}`, piece);
    return true;
  }
  at(row, col) {
    return this.#pieces.get(`${row}:${col}`) ?? null;
  }
  canLand(side, row, col) {
    const there = this.at(row, col);
    return this.#inside(row, col) && (there === null || there.side() !== side);
  }
  moves(row, col) {
    const piece = this.at(row, col);
    if (piece === null) return [];
    return [...piece.moves(this, row, col)].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  }
  move(row, col, toRow, toCol) {
    if (!this.moves(row, col).some(([r, c]) => r === toRow && c === toCol)) return false;
    this.#pieces.set(`${toRow}:${toCol}`, this.at(row, col));
    this.#pieces.delete(`${row}:${col}`);
    return true;
  }
}

const STRAIGHT = [[-1, 0], [1, 0], [0, -1], [0, 1]];

class Cart extends Piece {
  #side;
  #reach;
  constructor(side, reach) {
    super();
    this.#side = side;
    this.#reach = reach;
  }
  side() {
    return this.#side;
  }
  moves(board, row, col) {
    const cells = [];
    for (const [dr, dc] of STRAIGHT) {
      for (let step = 1; step <= this.#reach; step++) {
        const [r, c] = [row + dr * step, col + dc * step];
        if (board.canLand(this.#side, r, c)) cells.push([r, c]);
        if (board.at(r, c) !== null) break;
      }
    }
    return cells;
  }
}

class Frog extends Piece {
  #side;
  constructor(side) {
    super();
    this.#side = side;
  }
  side() {
    return this.#side;
  }
  moves(board, row, col) {
    return STRAIGHT.map(([dr, dc]) => [row + 2 * dr, col + 2 * dc]).filter(([r, c]) => board.canLand(this.#side, r, c));
  }
}

// ---- The program around your classes. ----
class Sparrow extends Piece {
  constructor(side) {
    super();
    this.mySide = side;
  }
  side() {
    return this.mySide;
  }
  moves(board, row, col) {
    const cells = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([dr, dc]) => [row + dr, col + dc]);
    return cells.filter(([r, c]) => board.canLand(this.mySide, r, c));
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const yes = (ok) => out.push(ok ? "yes" : "no");
let board;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "cart") yes(board.put(new Cart(a[0], Number(a[1])), Number(a[2]), Number(a[3])));
  else if (name === "frog") yes(board.put(new Frog(a[0]), Number(a[1]), Number(a[2])));
  else if (name === "sparrow") yes(board.put(new Sparrow(a[0]), Number(a[1]), Number(a[2])));
  else {
    const n = a.map(Number);
    if (name === "board") board = new Board(...n);
    else if (name === "at") out.push(board.at(...n)?.side() ?? "empty");
    else if (name === "move") yes(board.move(...n));
    else out.push(board.moves(...n).map((cell) => cell.join(":")).join(" ") || "-");
  }
}
console.log(out.join("\n"));
