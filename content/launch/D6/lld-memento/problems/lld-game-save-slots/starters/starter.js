class Memo {}

class Game {
  save() {
    throw new Error("write save in your class");
  }

  load(memo) {
    throw new Error("write load in your class");
  }
}

class Hero extends Game {
  earn(amount) {} // TODO
  pick(item) {}
  drop(item) {
    return false;
  }

  coins() {
    return 0;
  }

  bag() {
    return [];
  }

  save() {
    return new Memo();
  }

  load(memo) {}
}

class SaveShelf {
  constructor(limit) {}
  save(slot, game) {
    return "";
  }

  load(slot, game) {
    return false;
  }

  lock(slot) {
    return false;
  }

  unlock(slot) {
    return false;
  }

  slots() {
    return [];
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
