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
  #kinds = new Map();
  define(name, symbol, cost) {
    const known = this.get(name);
    if (known) {
      known.change(symbol, cost);
      return false;
    }
    this.#kinds.set(name, new TileKind(name, symbol, cost));
    return true;
  }
  derive(name, from) {
    const source = this.get(from);
    if (!source || this.get(name)) return false;
    this.#kinds.set(name, new TileKind(name, source.symbol(), source.cost()));
    return true;
  }
  get(name) {
    return this.#kinds.get(name) ?? null;
  }
}

class TerrainMap {
  #kinds;
  #tiles;
  constructor(kinds, rows, cols, name) {
    this.#kinds = kinds;
    const start = kinds.get(name);
    this.#tiles = Array.from({ length: rows }, () => Array(cols).fill(start));
  }
  set(row, col, name) {
    const kind = this.#kinds.get(name);
    const inside = 1 <= row && row <= this.#tiles.length && 1 <= col && col <= this.#tiles[0].length;
    if (!kind || !inside) return false;
    this.#tiles[row - 1][col - 1] = kind;
    return true;
  }
  row(number) {
    return this.#tiles[number - 1].map((kind) => kind.symbol()).join("");
  }
  cost(row, col) {
    return this.#tiles[row - 1][col - 1].cost();
  }
  total() {
    return this.#tiles.flat().reduce((sum, kind) => sum + kind.cost(), 0);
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
