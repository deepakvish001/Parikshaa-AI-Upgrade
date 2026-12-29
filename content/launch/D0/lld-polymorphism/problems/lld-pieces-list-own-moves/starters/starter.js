class Piece {
  side() {
    throw new Error("write side in your class");
  }

  moves(board, row, col) {
    throw new Error("write moves in your class");
  }
}

class Board {
  constructor(rows, cols) {} // TODO
  put(piece, row, col) {
    return false;
  }

  at(row, col) {
    return null;
  }

  canLand(side, row, col) {
    return false;
  }

  moves(row, col) {
    return [];
  }

  move(row, col, toRow, toCol) {
    return false;
  }
}

class Cart extends Piece {
  constructor(side, reach) {
    super();
  }

  side() {
    return "";
  }

  moves(board, row, col) {
    return [];
  }
}

class Frog extends Piece {
  constructor(side) {
    super();
  }

  side() {
    return "";
  }

  moves(board, row, col) {
    return [];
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
