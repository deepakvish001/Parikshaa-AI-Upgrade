class TileKind {
  #symbol;
  #cost;
  constructor(name, symbol, cost) {
    this.name = name;
    this.change(symbol, cost);
  }

  symbol() {
    return this.#symbol;
  }

  cost() {
    return this.#cost;
  }

  change(symbol, cost) {
    this.#symbol = symbol;
    this.#cost = cost;
  }
}

class Kinds {
  define(name, symbol, cost) {
    return false; // TODO
  }

  derive(name, from) {
    return false;
  }

  get(name) {
    return null;
  }
}

class TerrainMap {
  constructor(kinds, rows, cols, name) {}
  set(row, col, name) {
    return false;
  }

  row(number) {
    return "";
  }

  cost(row, col) {
    return 0;
  }

  total() {
    return 0;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const kinds = new Kinds();
const maps = new Map();
for (const row of rows.slice(1)) {
  const [name, a, b, c, d] = row.trim().split(" ");
  const map = maps.get(a);
  if (name === "define") out.push(kinds.define(a, b, Number(c)) ? "new" : "changed");
  else if (name === "derive") out.push(kinds.derive(a, b) ? "yes" : "no");
  else if (name === "tax") {
    const kind = kinds.get(a);
    if (kind) kind.change(kind.symbol(), kind.cost() + Number(b));
    out.push(kind ? kind.cost() : "unknown");
  } else if (name === "map") maps.set(a, new TerrainMap(kinds, Number(b), Number(c), d));
  else if (name === "set") out.push(map.set(Number(b), Number(c), d) ? "yes" : "no");
  else if (name === "row") out.push(map.row(Number(b)));
  else if (name === "cost") out.push(map.cost(Number(b), Number(c)));
  else out.push(map.total());
}

console.log(out.join("\n"));
