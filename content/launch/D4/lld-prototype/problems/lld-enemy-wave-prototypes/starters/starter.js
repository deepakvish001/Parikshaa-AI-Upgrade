class Change {
  apply(enemy) {
    throw new Error("the program writes this one");
  }
}

class Enemy {
  constructor(origin, health, speed) {} // TODO
  origin() {
    return "";
  }

  title() {
    return "";
  }

  health() {
    return 0;
  }

  speed() {
    return 0;
  }

  rename(title) {}
  setSpeed(speed) {}
  hurt(damage) {}
  clone() {
    return null;
  }
}

class Spawner {
  addWave(prototype) {
    return false; // TODO
  }

  spawn(origin, change) {
    return null;
  }

  split(enemy) {
    return null;
  }

  made(origin) {
    return 0;
  }

  alive(origin) {
    return 0;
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
