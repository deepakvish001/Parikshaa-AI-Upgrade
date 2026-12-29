class Part {
  openTasks() {
    throw new Error("write openTasks in your class");
  }
  hoursLeft() {
    throw new Error("write hoursLeft in your class");
  }
  lastDay() {
    throw new Error("write lastDay in your class");
  }
}

class Task extends Part {
  #hours;
  #day;
  constructor(hours, day) {
    super();
    this.#hours = hours;
    this.#day = day;
  }
  work(hours) {
    this.#hours = Math.max(0, this.#hours - hours);
  }
  openTasks() {
    return this.#hours > 0 ? 1 : 0;
  }
  hoursLeft() {
    return this.#hours;
  }
  lastDay() {
    return this.#hours > 0 ? this.#day : 0;
  }
}

class Group extends Part {
  #parts = [];
  add(part) {
    this.#parts.push(part);
  }
  openTasks() {
    return this.#parts.reduce((sum, p) => sum + p.openTasks(), 0);
  }
  hoursLeft() {
    return this.#parts.reduce((sum, p) => sum + p.hoursLeft(), 0);
  }
  lastDay() {
    return this.#parts.reduce((day, p) => Math.max(day, p.lastDay()), 0);
  }
}

class Member extends Group {}

class Team extends Group {}

class Project extends Group {
  #reserve;
  constructor(reserve) {
    super();
    this.#reserve = reserve;
  }
  hoursLeft() {
    return this.openTasks() > 0 ? super.hoursLeft() + this.#reserve : 0;
  }
}

class Dashboard {
  #watched = new Map();
  watch(name, part) {
    if (this.#watched.has(name)) return false;
    this.#watched.set(name, part);
    return true;
  }
  line(name) {
    const part = this.#watched.get(name);
    if (!part) return "unknown";
    const count = part.openTasks();
    return count ? `${name} ${count} open ${part.hoursLeft()} h day ${part.lastDay()}` : `${name} done`;
  }
  busiest() {
    let best = "-";
    let most = 0;
    for (const [name, part] of this.#watched) {
      const hours = part.hoursLeft();
      if (hours > most) {
        best = name;
        most = hours;
      }
    }
    return best;
  }
}

// ---- The program around your classes. ----
class Vendor extends Part {
  constructor(...answers) {
    super();
    this.answers = answers;
  }
  deliver() {
    this.answers = [0, 0, 0];
  }
  openTasks() {
    return this.answers[0];
  }
  hoursLeft() {
    return this.answers[1];
  }
  lastDay() {
    return this.answers[2];
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const board = new Dashboard();
const parts = new Map();
const tasks = new Map();
for (const row of rows.slice(1)) {
  const [name, id, ...a] = row.trim().split(" ");
  if (name === "member") parts.set(id, new Member());
  else if (name === "team") parts.set(id, new Team());
  else if (name === "project") parts.set(id, new Project(Number(a[0])));
  else if (name === "vendor") parts.set(id, new Vendor(...a.map(Number)));
  else if (name === "deliver") parts.get(id).deliver();
  else if (name === "task") {
    tasks.set(id, new Task(Number(a[1]), Number(a[2])));
    parts.get(a[0]).add(tasks.get(id));
  } else if (name === "work") tasks.get(id).work(Number(a[0]));
  else if (name === "add") parts.get(id).add(parts.get(a[0]));
  else if (name === "watch") out.push(board.watch(id, parts.get(id)) ? "yes" : "no");
  else out.push(name === "line" ? board.line(id) : board.busiest());
}
console.log(out.join("\n"));
