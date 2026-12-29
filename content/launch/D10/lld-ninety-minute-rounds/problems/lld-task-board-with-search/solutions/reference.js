class Filter {
  matches(task) {
    throw new Error("write matches in your class");
  }
}

class Task {
  #id;
  #title;
  #past = [];
  constructor(id, title) {
    this.#id = id;
    this.#title = title;
  }
  id() {
    return this.#id;
  }
  title() {
    return this.#title;
  }
  column() {
    return this.#past[this.#past.length - 1];
  }
  enter(column) {
    this.#past.push(column);
  }
  history() {
    return [...this.#past];
  }
}

class HasWord extends Filter {
  #word;
  constructor(word) {
    super();
    this.#word = word;
  }
  matches(task) {
    return task.title().split(" ").includes(this.#word);
  }
}

class InColumn extends Filter {
  #column;
  constructor(column) {
    super();
    this.#column = column;
  }
  matches(task) {
    return task.column() === this.#column;
  }
}

class Both extends Filter {
  #first;
  #second;
  constructor(first, second) {
    super();
    this.#first = first;
    this.#second = second;
  }
  matches(task) {
    return this.#first.matches(task) && this.#second.matches(task);
  }
}

class Column {
  ids = [];
  constructor(limit) {
    this.limit = limit;
  }
  isFull() {
    return this.ids.length >= this.limit;
  }
}

class TaskBoard {
  #columns = new Map();
  #tasks = new Map(); // id -> task, in the order of adding
  addColumn(name, limit) {
    if (this.#columns.has(name)) return false;
    this.#columns.set(name, new Column(limit));
    return true;
  }
  setLimit(name, limit) {
    if (!this.#columns.has(name)) return false;
    this.#columns.get(name).limit = limit;
    return true;
  }
  #hasRoom(column) {
    return this.#columns.has(column) && !this.#columns.get(column).isFull();
  }
  #put(task, column) {
    this.#columns.get(column).ids.push(task.id());
    task.enter(column);
  }
  add(id, column, title) {
    if (this.#tasks.has(id) || !this.#hasRoom(column)) return false;
    const task = new Task(id, title);
    this.#tasks.set(id, task);
    this.#put(task, column);
    return true;
  }
  move(id, column) {
    const task = this.#tasks.get(id);
    if (!task || task.column() === column || !this.#hasRoom(column)) return false;
    const old = this.#columns.get(task.column()).ids;
    old.splice(old.indexOf(id), 1);
    this.#put(task, column);
    return true;
  }
  tasks(column) {
    return [...(this.#columns.get(column)?.ids ?? [])];
  }
  history(id) {
    return this.#tasks.get(id)?.history() ?? [];
  }
  search(filter) {
    return [...this.#tasks.values()].filter((task) => filter.matches(task)).map((task) => task.id());
  }
}

// ---- The program around your classes. ----
class Longer extends Filter {
  constructor(words) {
    super();
    this.words = words;
  }
  matches(task) {
    return task.title().split(" ").length > this.words;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const board = new TaskBoard();
const kept = new Map();
function say(answer) {
  if (Array.isArray(answer)) {
    out.push(answer.join(" ") || "-");
    answer.push("scribble");
  } else out.push(answer ? "yes" : "no");
}
for (const row of rows.slice(1)) {
  const [name, a, b, ...rest] = row.trim().split(" ");
  if (name === "word") kept.set(a, new HasWord(b));
  else if (name === "in") kept.set(a, new InColumn(b));
  else if (name === "longer") kept.set(a, new Longer(Number(b)));
  else if (name === "both") kept.set(a, new Both(kept.get(b), kept.get(rest[0])));
  else if (name === "column") say(board.addColumn(a, Number(b)));
  else if (name === "limit") say(board.setLimit(a, Number(b)));
  else if (name === "add") say(board.add(a, b, rest.slice(1).join(" ")));
  else if (name === "move") say(board.move(a, b));
  else if (name === "tasks") say(board.tasks(a));
  else if (name === "history") say(board.history(a));
  else say(board.search(kept.get(a)));
}
console.log(out.join("\n"));
