class AttendanceStore {
  save(day, roll) {
    throw new Error("write save in your class");
  }

  has(day, roll) {
    throw new Error("write has in your class");
  }

  rolls(day) {
    throw new Error("write rolls in your class");
  }
}

class MemoryStore extends AttendanceStore {
  save(day, roll) {} // TODO
  has(day, roll) {
    return false;
  }

  rolls(day) {
    return [];
  }
}

class AttendanceApp {
  #rows = new Map(); // the app's own database: day -> rolls
  constructor(store) {}
  mark(day, roll) {
    if (!this.#rows.has(day)) this.#rows.set(day, new Set());
    if (this.#rows.get(day).has(roll)) return false;
    this.#rows.get(day).add(roll);
    return true;
  }

  present(day) {
    return this.#rows.get(day)?.size ?? 0;
  }

  absent(day, size) {
    const answer = [];
    for (let r = 1; r <= size; r++) if (!this.#rows.get(day)?.has(r)) answer.push(r);
    return answer;
  }
}

// ---- The program around your classes. ----
class BookStore extends AttendanceStore {
  lines = [];
  save(day, roll) {
    this.lines.unshift([day, roll]);
  }

  has(day, roll) {
    return this.rolls(day).includes(roll);
  }

  rolls(day) {
    return this.lines.filter((x) => x[0] === day).map((x) => x[1]);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const stores = new Map();
const apps = new Map();
for (const row of rows.slice(1)) {
  const [name, app, word, last] = row.trim().split(" ");
  if (name === "open" || name === "share") {
    const store = name === "share" ? stores.get(word) : word === "memory" ? new MemoryStore() : new BookStore();
    stores.set(app, store);
    apps.set(app, new AttendanceApp(store));
    continue;
  }

  const day = Number(word);
  const number = Number(last);
  if (name === "put") {
    if (!stores.get(app).has(day, number)) stores.get(app).save(day, number);
  } else if (name === "mark") out.push(apps.get(app).mark(day, number) ? "yes" : "no");
  else if (name === "present") out.push(apps.get(app).present(day));
  else out.push(apps.get(app).absent(day, number).join(" ") || "-");
}

console.log(out.join("\n"));
