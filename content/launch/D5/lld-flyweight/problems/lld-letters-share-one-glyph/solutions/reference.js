class Glyph {
  #letter;
  #font;
  constructor(letter, font) {
    this.#letter = letter;
    this.#font = font;
  }
  draw(place) {
    return `${this.#letter}/${this.#font}@${place}`;
  }
}

class Foundry {
  cast(letter, font) {
    throw new Error("write cast in your class");
  }
}

class GlyphShelf {
  #foundry;
  #glyphs = new Map();
  constructor(foundry) {
    this.#foundry = foundry;
  }
  get(letter, font) {
    const key = `${letter} ${font}`;
    if (!this.#glyphs.has(key)) this.#glyphs.set(key, this.#foundry.cast(letter, font));
    return this.#glyphs.get(key);
  }
}

class Page {
  #shelf;
  #glyphs = [];
  constructor(shelf) {
    this.#shelf = shelf;
  }
  type(letter, font) {
    this.#glyphs.push(this.#shelf.get(letter, font));
  }
  glyphAt(place) {
    return this.#glyphs[place - 1];
  }
  draw() {
    return this.#glyphs.map((g, i) => g.draw(i + 1));
  }
}

// ---- The program around your classes. ----
class NotingFoundry extends Foundry {
  notes = [];
  cast(letter, font) {
    this.notes.push(`${letter}:${font}`);
    return new Glyph(letter, font);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let foundry = new NotingFoundry();
let shelf = new GlyphShelf(foundry);
let page = new Page(shelf);
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "type") page.type(a, b);
  else if (name === "page") page = new Page(shelf);
  else if (name === "shelf") {
    foundry = new NotingFoundry();
    shelf = new GlyphShelf(foundry);
    page = new Page(shelf);
  } else if (name === "same") out.push(page.glyphAt(Number(a)) === page.glyphAt(Number(b)) ? "yes" : "no");
  else out.push((name === "draw" ? page.draw() : foundry.notes).join(" ") || "-");
}
console.log(out.join("\n"));
