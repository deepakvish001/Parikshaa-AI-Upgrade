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
  constructor(maker) {} // TODO
  size() {
    return 0;
  }
}

class StyledText {
  constructor(pool) {}
  append(text, font, size) {}
  format(first, last, font, size) {
    return false;
  }

  erase(first, last) {
    return false;
  }

  runs() {
    return [];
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
