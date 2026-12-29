class RiderRule {
  cost(steps, done) {
    throw new Error("write cost in your class");
  }
}

class Log {
  assigned(order, rider) {
    throw new Error("write assigned in your class");
  }
}

class Nearest extends RiderRule {
  cost(steps, done) {
    return 0; // TODO
  }
}

class FewestDone extends RiderRule {
  cost(steps, done) {
    return 0;
  }
}

class Dispatcher {
  constructor(rule, log) {}
  addRider(rider, x, y) {
    return false;
  }

  order(id, fromX, fromY, toX, toY) {
    return "";
  }

  delivered(id) {
    return false;
  }

  cancel(id) {
    return false;
  }

  rest(rider) {
    return false;
  }

  back(rider) {
    return false;
  }

  setRule(rule) {}
  status(id) {
    return "";
  }
}

// ---- The program around your classes. ----
class Mixed extends RiderRule {
  constructor(weight) {
    super();
    this.weight = weight;
  }

  cost(steps, done) {
    return steps + this.weight * done;
  }
}

class Diary extends Log {
  entries = [];
  assigned(order, rider) {
    this.entries.push(`${order}>${rider}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const diary = new Diary();
const desk = new Dispatcher(new Nearest(), diary);
for (const row of rows.slice(1)) {
  const [name, a, ...rest] = row.trim().split(" ");
  if (name === "nearest") desk.setRule(new Nearest());
  else if (name === "fewest") desk.setRule(new FewestDone());
  else if (name === "mixed") desk.setRule(new Mixed(Number(a)));
  else if (name === "log") out.push(diary.entries.splice(0).join(" ") || "-");
  else {
    const answer = desk[name === "rider" ? "addRider" : name](a, ...rest.map(Number));
    out.push(typeof answer === "string" ? answer : answer ? "yes" : "no");
  }
}

console.log(out.join("\n"));
