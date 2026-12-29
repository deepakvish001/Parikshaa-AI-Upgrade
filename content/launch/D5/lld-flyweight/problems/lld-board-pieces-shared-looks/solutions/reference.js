class Look {
  constructor(kind, colour) {
    this.kind = kind;
    this.colour = colour;
  }
  draw(square) {
    return `${this.colour}-${this.kind}@${square}`;
  }
}

class Artist {
  paint(kind, colour) {
    throw new Error("write paint in your class");
  }
}

class LookBook {
  #artist;
  #looks = new Map();
  constructor(artist) {
    this.#artist = artist;
  }
  look(kind, colour) {
    const key = `${kind} ${colour}`;
    if (!this.#looks.has(key)) this.#looks.set(key, this.#artist.paint(kind, colour));
    return this.#looks.get(key);
  }
}

class Board {
  #book;
  #pieces = new Map(); // id -> { look, square }
  #squares = new Map(); // square -> id
  constructor(book) {
    this.#book = book;
  }
  place(id, kind, colour, square) {
    if (this.#pieces.has(id) || this.#squares.has(square)) return false;
    this.#pieces.set(id, { look: this.#book.look(kind, colour), square });
    this.#squares.set(square, id);
    return true;
  }
  move(id, square) {
    const piece = this.#pieces.get(id);
    if (!piece) return "nobody";
    let result = "moved";
    const other = this.#squares.get(square);
    if (other !== undefined) {
      if (this.#pieces.get(other).look.colour === piece.look.colour) return "blocked";
      this.#pieces.delete(other);
      result = `took ${other}`;
    }
    this.#squares.delete(piece.square);
    piece.square = square;
    this.#squares.set(square, id);
    return result;
  }
  promote(id, kind) {
    const piece = this.#pieces.get(id);
    if (!piece) return false;
    piece.look = this.#book.look(kind, piece.look.colour);
    return true;
  }
  at(square) {
    return this.#squares.get(square) ?? "-";
  }
  lookOf(id) {
    return this.#pieces.get(id)?.look ?? null;
  }
}

// ---- The program around your classes. ----
class NotingArtist extends Artist {
  notes = [];
  paint(kind, colour) {
    this.notes.push(`${colour}-${kind}`);
    return new Look(kind, colour);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const artist = new NotingArtist();
const book = new LookBook(artist);
let board = new Board(book);
const boards = new Map([["main", board]]);
const yes = (ok) => (ok ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, a, b, c, d] = row.trim().split(" ");
  if (name === "board") {
    if (!boards.has(a)) boards.set(a, new Board(book));
    board = boards.get(a);
  } else if (name === "place") out.push(yes(board.place(a, b, c, Number(d))));
  else if (name === "move") out.push(board.move(a, Number(b)));
  else if (name === "promote") out.push(yes(board.promote(a, b)));
  else if (name === "at") out.push(board.at(Number(a)));
  else if (name === "show") {
    const look = board.lookOf(a);
    let text = "-";
    for (let s = 1; s <= 64 && look; s++) if (board.at(s) === a) text = look.draw(s);
    out.push(text);
  } else if (name === "same") out.push(yes(board.lookOf(a) && board.lookOf(a) === board.lookOf(b)));
  else out.push(artist.notes.join(" ") || "-");
}
console.log(out.join("\n"));
