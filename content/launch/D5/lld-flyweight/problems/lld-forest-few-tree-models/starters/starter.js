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
  constructor(loader) {} // TODO
  get(species, colour) {
    return null;
  }

  made() {
    return 0;
  }
}

class Forest {
  constructor(store) {}
  plant(x, y, species, colour, height) {
    return false;
  }

  cut(x, y) {
    return false;
  }

  grow(by) {}
  draw(x1, y1, x2, y2) {
    return [];
  }

  drawn() {
    return 0;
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
