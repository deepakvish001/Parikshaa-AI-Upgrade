class Paragraph {
  constructor(name) {
    this.name = name;
    this.parent = null;
  }
  homeIn(section) {
    return section.parent ? section.paragraphs : null;
  }
  number() {
    return `${this.parent.number()}p${this.parent.paragraphs.indexOf(this) + 1}`;
  }
  walk() {
    return [this];
  }
}

class Section {
  constructor(name) {
    this.name = name;
    this.parent = null;
    this.paragraphs = [];
    this.sections = [];
  }
  homeIn(section) {
    return section.sections;
  }
  number() {
    const place = `${this.parent.sections.indexOf(this) + 1}`;
    return this.parent.parent ? `${this.parent.number()}.${place}` : place;
  }
  walk() {
    return [this, ...[...this.paragraphs, ...this.sections].flatMap((x) => x.walk())];
  }
}

class Document {
  #top = new Section("-");
  #parts = new Map();
  #sections = new Map([["-", this.#top]]);
  #add(part, under) {
    const section = this.#sections.get(under);
    const home = section ? part.homeIn(section) : null;
    if (!home || this.#parts.has(part.name)) return false;
    home.push(part);
    part.parent = section;
    this.#parts.set(part.name, part);
    return true;
  }
  #takeOut(part) {
    const home = part.homeIn(part.parent);
    home.splice(home.indexOf(part), 1);
  }
  addSection(name, under) {
    const section = new Section(name);
    if (!this.#add(section, under)) return false;
    this.#sections.set(name, section);
    return true;
  }
  addParagraph(name, under) {
    return this.#add(new Paragraph(name), under);
  }
  move(name, under, place) {
    const part = this.#parts.get(name);
    const section = this.#sections.get(under);
    if (!part || !section) return false;
    for (let above = section; above; above = above.parent) if (above === part) return false;
    const home = part.homeIn(section);
    if (!home || place > home.length - (home.includes(part) ? 1 : 0) + 1) return false;
    this.#takeOut(part);
    home.splice(place - 1, 0, part);
    part.parent = section;
    return true;
  }
  remove(name) {
    const part = this.#parts.get(name);
    if (!part) return false;
    this.#takeOut(part);
    for (const x of part.walk()) {
      this.#parts.delete(x.name);
      this.#sections.delete(x.name);
    }
    return true;
  }
  numberOf(name) {
    return this.#parts.get(name)?.number() ?? "";
  }
  outline() {
    return this.#top.walk().slice(1).map((x) => `${x.number()}:${x.name}`);
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const docs = new Map([["main", new Document()]]);
let doc = docs.get("main");
const yes = (done) => (done ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  if (name === "open") {
    if (!docs.has(a)) docs.set(a, new Document());
    doc = docs.get(a);
  } else if (name === "number") out.push(doc.numberOf(a) || "none");
  else if (name === "outline") out.push(doc.outline().join(" ") || "-");
  else if (name === "section") out.push(yes(doc.addSection(a, b)));
  else if (name === "para") out.push(yes(doc.addParagraph(a, b)));
  else if (name === "move") out.push(yes(doc.move(a, b, Number(c))));
  else out.push(yes(doc.remove(a)));
}
console.log(out.join("\n"));
