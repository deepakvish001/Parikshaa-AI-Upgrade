class Change {
  apply(enemy) {
    throw new Error("the program writes this one");
  }
}

class Enemy {
  #origin;
  #title;
  #health;
  #speed;
  constructor(origin, health, speed) {
    this.#origin = origin;
    this.#title = origin;
    this.#health = health;
    this.#speed = speed;
  }
  origin() {
    return this.#origin;
  }
  title() {
    return this.#title;
  }
  health() {
    return this.#health;
  }
  speed() {
    return this.#speed;
  }
  rename(title) {
    this.#title = title;
  }
  setSpeed(speed) {
    this.#speed = speed;
  }
  hurt(damage) {
    this.#health = Math.max(0, this.#health - damage);
  }
  clone() {
    const twin = new Enemy(this.#origin, this.#health, this.#speed);
    twin.#title = this.#title;
    return twin;
  }
}

class Spawner {
  #waves = new Map();
  #enemies = [];
  addWave(prototype) {
    if (this.#waves.has(prototype.origin())) return false;
    this.#waves.set(prototype.origin(), prototype.clone());
    return true;
  }
  spawn(origin, change) {
    if (!this.#waves.has(origin)) return null;
    const enemy = this.#waves.get(origin).clone();
    change.apply(enemy);
    return this.#enter(enemy);
  }
  split(enemy) {
    return enemy.health() > 0 ? this.#enter(enemy.clone()) : null;
  }
  #enter(enemy) {
    this.#enemies.push(enemy);
    return enemy;
  }
  made(origin) {
    return this.#enemies.filter((e) => e.origin() === origin).length;
  }
  alive(origin) {
    return this.#enemies.filter((e) => e.origin() === origin && e.health() > 0).length;
  }
}

// ---- The program around your classes. ----
class Faster extends Change {
  constructor(value) {
    super();
    this.value = Number(value);
  }
  apply(enemy) {
    enemy.setSpeed(enemy.speed() + this.value);
  }
}

class Weaker extends Change {
  constructor(value) {
    super();
    this.value = Number(value);
  }
  apply(enemy) {
    enemy.hurt(this.value);
  }
}

class Named extends Change {
  constructor(value) {
    super();
    this.value = value;
  }
  apply(enemy) {
    enemy.rename(this.value);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const kinds = { fast: Faster, weak: Weaker, named: Named };
const show = (e) => out.push(e ? `${e.title()} ${e.health()} ${e.speed()}` : "none");
let spawner = new Spawner();
let enemies = [];
for (const row of rows.slice(1)) {
  const [command, a, b, c] = row.trim().split(" ");
  if (command === "new") {
    spawner = new Spawner();
    enemies = [];
  } else if (command === "wave") {
    const mine = new Enemy(a, Number(b), Number(c));
    out.push(spawner.addWave(mine) ? "yes" : "no");
    mine.rename("used");
    mine.hurt(1);
  } else if (command === "made") out.push(spawner.made(a));
  else if (command === "alive") out.push(spawner.alive(a));
  else if (command === "spawn") {
    const enemy = spawner.spawn(a, new kinds[b](c));
    if (enemy) enemies.push(enemy);
    show(enemy);
  } else {
    let enemy = enemies[a - 1];
    if (command === "hurt" && enemy) {
      enemy.hurt(Number(b));
      continue;
    }
    if (command === "split" && enemy) {
      enemy = spawner.split(enemy);
      if (enemy) enemies.push(enemy);
    }
    show(enemy);
  }
}
console.log(out.join("\n"));
