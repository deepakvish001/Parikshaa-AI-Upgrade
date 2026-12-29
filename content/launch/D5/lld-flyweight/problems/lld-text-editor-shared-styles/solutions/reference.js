class Style {
  name() {
    throw new Error("write name in your class");
  }
}

class StyleMaker {
  make(font, size) {
    throw new Error("write make in your class");
  }
  drop(style) {
    throw new Error("write drop in your class");
  }
}

class StylePool {
  #maker;
  #styles = new Map(); // name -> { style, uses }
  constructor(maker) {
    this.#maker = maker;
  }
  get(font, size) {
    const name = `${font}/${size}`;
    if (!this.#styles.has(name)) this.#styles.set(name, { style: this.#maker.make(font, size), uses: 0 });
    return this.#styles.get(name).style;
  }
  hold(style) {
    this.#styles.get(style.name()).uses++;
  }
  release(style) {
    const name = style.name();
    if (--this.#styles.get(name).uses > 0) return;
    this.#styles.delete(name);
    this.#maker.drop(style);
  }
  size() {
    return this.#styles.size;
  }
}

class StyledText {
  #pool;
  #runs = []; // { letters, style }
  constructor(pool) {
    this.#pool = pool;
  }
  append(text, font, size) {
    this.#set([...this.#runs, { letters: text, style: this.#pool.get(font, size) }]);
  }
  format(first, last, font, size) {
    if (!this.#inside(first, last)) return false;
    const letters = this.#part(first, last).map((run) => run.letters).join("");
    const middle = { letters, style: this.#pool.get(font, size) };
    this.#set([...this.#part(1, first - 1), middle, ...this.#part(last + 1, this.#length())]);
    return true;
  }
  erase(first, last) {
    if (!this.#inside(first, last)) return false;
    this.#set([...this.#part(1, first - 1), ...this.#part(last + 1, this.#length())]);
    return true;
  }
  runs() {
    return this.#runs.map((run) => `${run.letters}:${run.style.name()}`);
  }
  #length() {
    return this.#runs.reduce((sum, run) => sum + run.letters.length, 0);
  }
  #inside(first, last) {
    return 1 <= first && first <= last && last <= this.#length();
  }
  #part(first, last) {
    const pieces = [];
    let before = 0;
    for (const { letters, style } of this.#runs) {
      const piece = letters.slice(Math.max(0, first - 1 - before), Math.max(0, last - before));
      if (piece) pieces.push({ letters: piece, style });
      before += letters.length;
    }
    return pieces;
  }
  #set(pieces) {
    const joined = [];
    for (const { letters, style } of pieces) {
      const end = joined[joined.length - 1];
      if (end && end.style === style) end.letters += letters;
      else joined.push({ letters, style });
    }
    for (const run of joined) this.#pool.hold(run.style);
    for (const run of this.#runs) this.#pool.release(run.style);
    this.#runs = joined;
  }
}

// ---- The program around your classes. ----
class LiveStyle extends Style {
  constructor(text) {
    super();
    this.text = text;
  }
  name() {
    return this.text;
  }
}

class CountingMaker extends StyleMaker {
  made = 0;
  dropped = 0;
  make(font, size) {
    this.made++;
    return new LiveStyle(`${font}/${size}`);
  }
  drop(style) {
    this.dropped++;
    style.text = "gone";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const maker = new CountingMaker();
const pool = new StylePool(maker);
let text = new StyledText(pool);
const texts = new Map([["main", text]]);
for (const row of rows.slice(1)) {
  const [name, a, b, c, d] = row.trim().split(" ");
  if (name === "text") {
    if (!texts.has(a)) texts.set(a, new StyledText(pool));
    text = texts.get(a);
  } else if (name === "append") text.append(a, b, Number(c));
  else if (name === "format") out.push(text.format(Number(a), Number(b), c, Number(d)) ? "yes" : "no");
  else if (name === "erase") out.push(text.erase(Number(a), Number(b)) ? "yes" : "no");
  else if (name === "runs") out.push(text.runs().join(" ") || "-");
  else out.push(`${maker.made} ${maker.dropped} ${pool.size()}`);
}
console.log(out.join("\n"));
