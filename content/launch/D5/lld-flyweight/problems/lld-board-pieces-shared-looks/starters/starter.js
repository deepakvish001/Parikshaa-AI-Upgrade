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
  constructor(artist) {} // TODO
  look(kind, colour) {
    return null;
  }
}

class Board {
  constructor(book) {}
  place(id, kind, colour, square) {
    return false;
  }

  move(id, square) {
    return "";
  }

  promote(id, kind) {
    return false;
  }

  at(square) {
    return "-";
  }

  lookOf(id) {
    return null;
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
