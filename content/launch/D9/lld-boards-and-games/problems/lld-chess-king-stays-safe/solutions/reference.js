class Squares {
  isEmpty(row, col) {
    throw new Error("write isEmpty in your class");
  }
}

class Piece {
  constructor(side) {
    this.side = side;
  }
  isKing() {
    return false;
  }
  reaches(squares, row, col, toRow, toCol) {
    throw new Error("write reaches in your class");
  }
}

function clearBetween(squares, row, col, toRow, toCol) {
  const steps = Math.max(Math.abs(toRow - row), Math.abs(toCol - col));
  const down = (toRow - row) / steps;
  const right = (toCol - col) / steps;
  for (let i = 1; i < steps; i++) {
    if (!squares.isEmpty(row + down * i, col + right * i)) return false;
  }
  return true;
}

class King extends Piece {
  isKing() {
    return true;
  }
  reaches(squares, row, col, toRow, toCol) {
    return Math.max(Math.abs(toRow - row), Math.abs(toCol - col)) === 1;
  }
}

class Rook extends Piece {
  reaches(squares, row, col, toRow, toCol) {
    return (row === toRow || col === toCol) && clearBetween(squares, row, col, toRow, toCol);
  }
}

class Bishop extends Piece {
  reaches(squares, row, col, toRow, toCol) {
    return Math.abs(toRow - row) === Math.abs(toCol - col) && clearBetween(squares, row, col, toRow, toCol);
  }
}

class Knight extends Piece {
  reaches(squares, row, col, toRow, toCol) {
    return Math.abs(toRow - row) * Math.abs(toCol - col) === 2;
  }
}

class Board extends Squares {
  #size;
  #grid;
  constructor(size) {
    super();
    this.#size = size;
    this.#grid = Array.from({ length: size }, () => Array(size).fill(null));
  }
  isEmpty(row, col) {
    return !this.#inside(row, col) || this.#grid[row][col] === null;
  }
  place(piece, row, col) {
    const secondKing = piece.isKing() && this.#kingOf(piece.side) !== undefined;
    if (!this.#inside(row, col) || !this.isEmpty(row, col) || secondKing) return false;
    this.#grid[row][col] = piece;
    return true;
  }
  move(side, row, col, toRow, toCol) {
    if (this.isEmpty(row, col)) return "empty";
    if (this.#grid[row][col].side !== side) return "not-yours";
    if (!this.#canGo(row, col, toRow, toCol)) return "cannot";
    if (this.#opensKing(row, col, toRow, toCol)) return "king-open";
    return this.#shift(row, col, toRow, toCol) === null ? "moved" : "took";
  }
  movesFrom(row, col) {
    const found = [];
    if (this.isEmpty(row, col)) return found;
    for (let r = 0; r < this.#size; r++) {
      for (let c = 0; c < this.#size; c++) {
        if (this.#canGo(row, col, r, c) && !this.#opensKing(row, col, r, c)) found.push(`${r}.${c}`);
      }
    }
    return found;
  }
  state(side) {
    const canMove = this.#standing(side).some(([, r, c]) => this.movesFrom(r, c).length > 0);
    if (this.#underAttack(side)) return canMove ? "check" : "mate";
    return canMove ? "safe" : "stuck";
  }
  #inside(row, col) {
    return row >= 0 && row < this.#size && col >= 0 && col < this.#size;
  }
  #standing(side) {
    const all = this.#grid.flatMap((cells, r) => cells.map((piece, c) => [piece, r, c]));
    return all.filter(([piece]) => piece !== null && piece.side === side);
  }
  #kingOf(side) {
    return this.#standing(side).find(([piece]) => piece.isKing());
  }
  #canGo(row, col, toRow, toCol) {
    if (!this.#inside(toRow, toCol) || (row === toRow && col === toCol)) return false;
    const piece = this.#grid[row][col];
    const there = this.#grid[toRow][toCol];
    if (there !== null && (there.isKing() || there.side === piece.side)) return false;
    return piece.reaches(this, row, col, toRow, toCol);
  }
  #underAttack(side) {
    const king = this.#kingOf(side);
    if (king === undefined) return false;
    const others = this.#standing(side === "white" ? "black" : "white");
    return others.some(([piece, r, c]) => piece.reaches(this, r, c, king[1], king[2]));
  }
  #shift(row, col, toRow, toCol) {
    const taken = this.#grid[toRow][toCol];
    this.#grid[toRow][toCol] = this.#grid[row][col];
    this.#grid[row][col] = null;
    return taken;
  }
  #opensKing(row, col, toRow, toCol) {
    const side = this.#grid[row][col].side;
    const taken = this.#shift(row, col, toRow, toCol);
    const opened = this.#underAttack(side);
    this.#shift(toRow, toCol, row, col);
    this.#grid[toRow][toCol] = taken;
    return opened;
  }
}

// ---- The program around your classes. ----
class Scout extends Piece {
  reaches(squares, row, col, toRow, toCol) {
    const down = Math.abs(toRow - row);
    const right = Math.abs(toCol - col);
    return down * right === 0 && down + right === 2 && squares.isEmpty((row + toRow) / 2, (col + toCol) / 2);
  }
}

const kinds = { king: King, rook: Rook, bishop: Bishop, knight: Knight, scout: Scout };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const boards = [new Board(8), new Board(8)];
let now = 0;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  const board = boards[now];
  if (name === "new") boards[now] = new Board(Number(a[0]));
  else if (name === "other") now = 1 - now;
  else if (name === "place") out.push(board.place(new kinds[a[0]](a[1]), Number(a[2]), Number(a[3])) ? "placed" : "refused");
  else if (name === "move") out.push(board.move(a[0], ...a.slice(1).map(Number)));
  else if (name === "moves") out.push(board.movesFrom(Number(a[0]), Number(a[1])).join(" ") || "-");
  else out.push(board.state(a[0]));
}
console.log(out.join("\n"));
