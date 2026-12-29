class Filter {
  matches(task) {
    throw new Error("write matches in your class");
  }
}

class Task {
  id() {
    return "";
  }

  title() {
    return "";
  }

  column() {
    return "";
  }
}

class HasWord extends Filter {
  constructor(word) {
    super(); // TODO
  }

  matches(task) {
    return false;
  }
}

class InColumn extends Filter {
  constructor(column) {
    super();
  }

  matches(task) {
    return false;
  }
}

class Both extends Filter {
  constructor(first, second) {
    super();
  }

  matches(task) {
    return false;
  }
}

class TaskBoard {
  addColumn(name, limit) {
    return false;
  }

  setLimit(name, limit) {
    return false;
  }

  add(id, column, title) {
    return false;
  }

  move(id, column) {
    return false;
  }

  tasks(column) {
    return [];
  }

  history(id) {
    return [];
  }

  search(filter) {
    return [];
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
