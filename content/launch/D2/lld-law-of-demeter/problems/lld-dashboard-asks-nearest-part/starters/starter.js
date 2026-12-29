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
  constructor(hours, day) {
    super();
    this.hours = hours;
    this.day = day;
  }

  work(hours) {
    this.hours = Math.max(0, this.hours - hours);
  }

  openTasks() {
    return 0; // TODO
  }

  hoursLeft() {
    return 0;
  }

  lastDay() {
    return 0;
  }
}

class Member extends Part {
  tasks = [];
  add(part) {
    this.tasks.push(part);
  }

  openTasks() {
    return 0;
  }

  hoursLeft() {
    return 0;
  }

  lastDay() {
    return 0;
  }
}

class Team extends Part {
  members = [];
  add(part) {
    this.members.push(part);
  }

  openTasks() {
    return 0;
  }

  hoursLeft() {
    return 0;
  }

  lastDay() {
    return 0;
  }
}

class Project extends Part {
  teams = [];
  constructor(reserve) {
    super();
    this.reserve = reserve;
  }

  add(part) {
    this.teams.push(part);
  }

  openTasks() {
    return 0;
  }

  hoursLeft() {
    return 0;
  }

  lastDay() {
    return 0;
  }
}

class Dashboard {
  #projects = new Map();
  watch(name, part) {
    if (this.#projects.has(name)) return false;
    this.#projects.set(name, part);
    return true;
  }

  #numbers(project) {
    let count = 0;
    let hours = 0;
    let day = 0;
    if (!(project instanceof Project)) return [0, 0, 0];
    for (const team of project.teams) {
      if (!(team instanceof Team)) continue;
      for (const member of team.members) {
        if (!(member instanceof Member)) continue;
        for (const task of member.tasks) {
          if (task.hours === 0) continue;
          count++;
          hours += task.hours;
          day = Math.max(day, task.day);
        }
      }
    }

    return [count, count ? hours + project.reserve : 0, day];
  }

  line(name) {
    if (!this.#projects.has(name)) return "unknown";
    const [count, hours, day] = this.#numbers(this.#projects.get(name));
    return count ? `${name} ${count} open ${hours} h day ${day}` : `${name} done`;
  }

  busiest() {
    let best = "-";
    let most = 0;
    for (const [name, project] of this.#projects) {
      const hours = this.#numbers(project)[1];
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
