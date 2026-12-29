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

class King extends Piece {
  reaches(squares, row, col, toRow, toCol) {
    return false; // TODO
  }
}

class Rook extends Piece {
  reaches(squares, row, col, toRow, toCol) {
    return false;
  }
}

class Bishop extends Piece {
  reaches(squares, row, col, toRow, toCol) {
    return false;
  }
}

class Knight extends Piece {
  reaches(squares, row, col, toRow, toCol) {
    return false;
  }
}

class Board extends Squares {
  constructor(size) {
    super();
  }

  isEmpty(row, col) {
    return false;
  }

  place(piece, row, col) {
    return false;
  }

  move(side, row, col, toRow, toCol) {
    return "";
  }

  movesFrom(row, col) {
    return [];
  }

  state(side) {
    return "";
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
