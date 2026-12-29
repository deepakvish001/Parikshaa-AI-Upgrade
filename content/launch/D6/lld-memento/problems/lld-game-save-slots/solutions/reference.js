class Memo {}

class Game {
  save() {
    throw new Error("write save in your class");
  }
  load(memo) {
    throw new Error("write load in your class");
  }
}

class HeroMemo extends Memo {
  constructor(coins, bag) {
    super();
    this.coins = coins;
    this.bag = [...bag];
    Object.freeze(this);
  }
}

class Hero extends Game {
  #coins = 0;
  #bag = [];
  earn(amount) {
    this.#coins += amount;
  }
  pick(item) {
    this.#bag.push(item);
  }
  drop(item) {
    const at = this.#bag.indexOf(item);
    if (at < 0) return false;
    this.#bag.splice(at, 1);
    return true;
  }
  coins() {
    return this.#coins;
  }
  bag() {
    return [...this.#bag];
  }
  save() {
    return new HeroMemo(this.#coins, this.#bag);
  }
  load(memo) {
    this.#coins = memo.coins;
    this.#bag = [...memo.bag];
  }
}

class SaveShelf {
  #limit;
  #saves = new Map(); // slot -> memo, oldest first
  #locked = new Set();
  constructor(limit) {
    this.#limit = limit;
  }
  save(slot, game) {
    if (this.#locked.has(slot)) return "locked";
    const filled = this.#saves.delete(slot);
    if (!filled && this.#saves.size === this.#limit) {
      const oldest = this.slots().find((s) => !this.#locked.has(s));
      if (oldest === undefined) return "full";
      this.#saves.delete(oldest);
    }
    this.#saves.set(slot, game.save());
    return filled ? "replaced" : "saved";
  }
  load(slot, game) {
    if (!this.#saves.has(slot)) return false;
    game.load(this.#saves.get(slot));
    return true;
  }
  lock(slot) {
    if (!this.#saves.has(slot)) return false;
    this.#locked.add(slot);
    return true;
  }
  unlock(slot) {
    this.#locked.delete(slot);
    return this.#saves.has(slot);
  }
  slots() {
    return [...this.#saves.keys()];
  }
}

// ---- The program around your classes. ----
class Laps extends Memo {
  constructor(laps) {
    super();
    this.laps = laps;
  }
}

class Race extends Game {
  laps = 0;
  asked = 0;
  save() {
    this.asked++;
    return new Laps(this.laps);
  }
  load(memo) {
    this.laps = memo.laps;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const limit = Number(rows[0].split(" ")[1]);
const yes = (b) => (b ? "yes" : "no");
const out = [];
const games = { hero: new Hero(), race: new Race() };
const shelves = { hero: new SaveShelf(limit), race: new SaveShelf(limit) };
let use = "hero";
for (const row of rows.slice(1)) {
  const [name, a] = row.trim().split(" ");
  const { hero, race } = games;
  const shelf = shelves[use];
  if (name === "earn") hero.earn(Number(a));
  else if (name === "pick") hero.pick(a);
  else if (name === "drop") out.push(yes(hero.drop(a)));
  else if (name === "lap") race.laps++;
  else if (name === "fresh") games.hero = new Hero();
  else if (name === "hero") out.push(`${hero.coins()} ${hero.bag().join(" ") || "-"}`);
  else if (name === "race") out.push(`${race.laps} ${race.asked}`);
  else if (name === "use") use = a;
  else if (name === "save") out.push(shelf.save(a, games[use]));
  else if (name === "load") out.push(yes(shelf.load(a, games[use])));
  else if (name === "lock") out.push(yes(shelf.lock(a)));
  else if (name === "unlock") out.push(yes(shelf.unlock(a)));
  else out.push(shelf.slots().join(" ") || "-");
}
console.log(out.join("\n"));
