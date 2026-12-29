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

class Beast {
  #name;
  #strength;
  constructor(name, strength) {
    this.#name = name;
    this.#strength = strength;
  }
  name() {
    return this.#name;
  }
  hit(force) {
    this.#strength = Math.max(0, this.#strength - force);
    return this.#strength;
  }
}

class Grass {
  name() {
    return "grass";
  }
  force(damage) {
    return damage;
  }
}

class Ice {
  name() {
    return "ice";
  }
  force(damage) {
    return Math.floor(damage / 2);
  }
}

class Treasure {
  #name;
  #coins;
  constructor(name, coins) {
    this.#name = name;
    this.#coins = coins;
  }
  name() {
    return this.#name;
  }
  coins() {
    return this.#coins;
  }
}

class ForestKit extends WorldKit {
  makeEnemy() {
    return new Beast("wolf", 30);
  }
  makeGround() {
    return new Grass();
  }
  makePrize() {
    return new Treasure("honey", 10);
  }
}

class SnowKit extends WorldKit {
  makeEnemy() {
    return new Beast("bear", 50);
  }
  makeGround() {
    return new Ice();
  }
  makePrize() {
    return new Treasure("gem", 25);
  }
}

class LevelKit extends WorldKit {
  #parent;
  #enemyFrom;
  #groundFrom;
  #prizeFrom;
  constructor(parent) {
    super();
    this.#parent = parent;
    this.#enemyFrom = this.#groundFrom = this.#prizeFrom = parent;
  }
  makeEnemy() {
    return this.#enemyFrom.makeEnemy();
  }
  makeGround() {
    return this.#groundFrom.makeGround();
  }
  makePrize() {
    return this.#prizeFrom.makePrize();
  }
  replaceEnemy(kit) {
    this.#enemyFrom = kit;
  }
  replaceGround(kit) {
    this.#groundFrom = kit;
  }
  replacePrize(kit) {
    this.#prizeFrom = kit;
  }
  restoreEnemy() {
    this.#enemyFrom = this.#parent;
  }
  restoreGround() {
    this.#groundFrom = this.#parent;
  }
  restorePrize() {
    this.#prizeFrom = this.#parent;
  }
}

class Room {
  #kit;
  #ground;
  #enemy;
  #coins = 0;
  constructor(kit) {
    this.#kit = kit;
    this.#ground = kit.makeGround();
    this.#enemy = kit.makeEnemy();
  }
  look() {
    return [this.#enemy.name(), this.#ground.name()];
  }
  hit(damage) {
    const name = this.#enemy.name();
    const left = this.#enemy.hit(this.#ground.force(damage));
    if (left > 0) return `${name} ${left}`;
    const prize = this.#kit.makePrize();
    this.#coins += prize.coins();
    this.#enemy = this.#kit.makeEnemy();
    return `${name} beaten ${prize.name()}`;
  }
  coins() {
    return this.#coins;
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
