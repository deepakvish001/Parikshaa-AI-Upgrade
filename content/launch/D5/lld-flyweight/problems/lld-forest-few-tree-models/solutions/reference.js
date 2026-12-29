class TreeModel {
  draw(x, y, height) {
    throw new Error("write draw in your class");
  }
}

class Loader {
  load(species, colour) {
    throw new Error("write load in your class");
  }
}

class ModelStore {
  #loader;
  #models = new Map();
  constructor(loader) {
    this.#loader = loader;
  }
  get(species, colour) {
    const key = `${species} ${colour}`;
    if (!this.#models.has(key)) this.#models.set(key, this.#loader.load(species, colour));
    return this.#models.get(key);
  }
  made() {
    return this.#models.size;
  }
}

class Forest {
  #store;
  #trees = new Map(); // "x,y" -> tree, in the order of planting
  #drawn = 0;
  constructor(store) {
    this.#store = store;
  }
  plant(x, y, species, colour, height) {
    if (this.#trees.has(`${x},${y}`)) return false;
    this.#trees.set(`${x},${y}`, { x, y, species, colour, height });
    return true;
  }
  cut(x, y) {
    return this.#trees.delete(`${x},${y}`);
  }
  grow(by) {
    for (const tree of this.#trees.values()) tree.height += by;
  }
  draw(x1, y1, x2, y2) {
    const seen = [...this.#trees.values()].filter((t) => x1 <= t.x && t.x <= x2 && y1 <= t.y && t.y <= y2);
    this.#drawn += seen.length;
    return seen.map((t) => this.#store.get(t.species, t.colour).draw(t.x, t.y, t.height));
  }
  drawn() {
    return this.#drawn;
  }
}

// ---- The program around your classes. ----
class Full extends TreeModel {
  constructor(name) {
    super();
    this.name = name;
  }
  draw(x, y, height) {
    return `${this.name}@${x},${y},${height}`;
  }
}

class Shadow extends TreeModel {
  draw(x, y, height) {
    return `shadow@${x},${y},${Math.floor(height / 2)}`;
  }
}

class NotingLoader extends Loader {
  notes = [];
  load(species, colour) {
    this.notes.push(`${species}:${colour}`);
    return colour === "black" ? new Shadow() : new Full(`${colour}-${species}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const loader = new NotingLoader();
const store = new ModelStore(loader);
let forest = new Forest(store);
const forests = new Map([["home", forest]]);
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "forest") {
    if (!forests.has(a[0])) forests.set(a[0], new Forest(store));
    forest = forests.get(a[0]);
  } else if (name === "plant") out.push(forest.plant(Number(a[0]), Number(a[1]), a[2], a[3], Number(a[4])) ? "yes" : "no");
  else if (name === "cut") out.push(forest.cut(Number(a[0]), Number(a[1])) ? "yes" : "no");
  else if (name === "grow") forest.grow(Number(a[0]));
  else if (name === "counts") out.push(`${store.made()} ${forest.drawn()}`);
  else out.push((name === "draw" ? forest.draw(...a.map(Number)) : loader.notes).join(" ") || "-");
}
console.log(out.join("\n"));
