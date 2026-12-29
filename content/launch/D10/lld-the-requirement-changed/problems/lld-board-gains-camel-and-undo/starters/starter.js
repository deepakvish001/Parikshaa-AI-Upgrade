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
    return false; // TODO: new, today the board holds the rule
  }
}

class Horse extends Piece {
  letter() {
    return "h";
  }

  reaches(squares, fromRow, fromCol, toRow, toCol) {
    return false; // new, today the board holds the rule
  }
}

class Camel extends Piece {
  letter() {
    return "c";
  }

  reaches(squares, fromRow, fromCol, toRow, toCol) {
    return false; // new
  }
}

class Board extends Squares {
  constructor(size) {
    super();
    this.grid = Array.from({ length: size }, () => Array(size).fill("."));
    this.turn = "white";
  }

  isFree(row, col) {
    return this.grid[row][col] === ".";
  }

  at(row, col) {
    return this.grid[row][col];
  }

  place(row, col, side, piece) {
    if (!this.isFree(row, col)) return false;
    this.grid[row][col] = side === "white" ? piece.letter().toUpperCase() : piece.letter();
    return true;
  }

  move(fromRow, fromCol, toRow, toCol) {
    const isWhite = (letter) => letter === letter.toUpperCase();
    const piece = this.grid[fromRow][fromCol];
    const target = this.grid[toRow][toCol];
    const white = this.turn === "white";
    if (piece === ".") return "empty";
    if (isWhite(piece) !== white) return "turn";
    if (target !== "." && isWhite(target) === white) return "own";
    const down = Math.abs(toRow - fromRow);
    const right = Math.abs(toCol - fromCol);
    if (piece === "e" || piece === "E") {
      if (down > 0 && right > 0) return "no";
      for (let i = 1; i < Math.max(down, right); i++) {
        const row = fromRow + i * Math.sign(toRow - fromRow);
        const col = fromCol + i * Math.sign(toCol - fromCol);
        if (!this.isFree(row, col)) return "no";
      }
    } else if (piece === "h" || piece === "H") {
      if (down * right !== 2) return "no";
    } else {
      return "no";
    }

    this.grid[fromRow][fromCol] = ".";
    this.grid[toRow][toCol] = piece;
    this.turn = white ? "black" : "white";
    return target === "." ? "ok" : "took";
  }

  // new
  undo() {
    return false;
  }

  redo() {
    return false;
  }

  taken(side) {
    return [];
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
