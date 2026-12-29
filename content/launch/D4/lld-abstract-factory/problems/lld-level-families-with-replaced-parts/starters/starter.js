// JavaScript has no interfaces. These are the promises that a class keeps:
// Enemy: name(), hit(force)     Ground: name(), force(damage)
// Prize: name(), coins()
class WorldKit {
  makeEnemy() {
    throw new Error("write makeEnemy in your class");
  }

  makeGround() {
    throw new Error("write makeGround in your class");
  }

  makePrize() {
    throw new Error("write makePrize in your class");
  }
}

class ForestKit extends WorldKit {
  // TODO: also write the enemies, grounds and prizes
  makeEnemy() {
    return null;
  }

  makeGround() {
    return null;
  }

  makePrize() {
    return null;
  }
}

class SnowKit extends WorldKit {
  makeEnemy() {
    return null;
  }

  makeGround() {
    return null;
  }

  makePrize() {
    return null;
  }
}

class LevelKit extends WorldKit {
  constructor(parent) {
    super();
  }

  makeEnemy() {
    return null;
  }

  makeGround() {
    return null;
  }

  makePrize() {
    return null;
  }

  replaceEnemy(kit) {}
  replaceGround(kit) {}
  replacePrize(kit) {}
  restoreEnemy() {}
  restoreGround() {}
  restorePrize() {}
}

class Room {
  constructor(kit) {}
  look() {
    return [];
  }

  hit(damage) {
    return "";
  }

  coins() {
    return 0;
  }
}

// ---- The program around your classes. ----
class OwnPart {
  constructor(name, number, strength) {
    this.called = name;
    this.number = number;
    this.strength = strength;
  }

  name() {
    return this.called;
  }

  hit(force) {
    return (this.strength = Math.max(0, this.strength - force));
  }

  force(damage) {
    return damage + 1;
  }

  coins() {
    return this.number;
  }
}

class OwnKit extends WorldKit {
  made = 0;
  constructor(word, strength) {
    super();
    this.word = word;
    this.strength = strength;
  }

  make(part) {
    this.made++;
    return new OwnPart(`${this.word}-${part}-${this.made}`, this.made, this.strength);
  }

  makeEnemy() {
    return this.make("enemy");
  }

  makeGround() {
    return this.make("ground");
  }

  makePrize() {
    return this.make("prize");
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const kits = [];
const rooms = [];
let room = null;
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  if (name === "kit") {
    if (a === "forest") kits.push(new ForestKit());
    else if (a === "snow") kits.push(new SnowKit());
    else if (a === "level") kits.push(new LevelKit(kits[Number(b) - 1]));
    else kits.push(new OwnKit(b, Number(c)));
  } else if (name === "replace") {
    const level = kits[Number(a) - 1];
    const source = kits[Number(c) - 1];
    if (b === "enemy") level.replaceEnemy(source);
    else if (b === "ground") level.replaceGround(source);
    else level.replacePrize(source);
  } else if (name === "restore") {
    const level = kits[Number(a) - 1];
    if (b === "enemy") level.restoreEnemy();
    else if (b === "ground") level.restoreGround();
    else level.restorePrize();
  } else if (name === "room") rooms.push((room = new Room(kits[Number(a) - 1])));
  else if (name === "use") room = rooms[Number(a) - 1];
  else if (name === "look") out.push(room.look().join(" "));
  else if (name === "hit") out.push(room.hit(Number(a)));
  else out.push(room.coins());
}

console.log(out.join("\n"));
