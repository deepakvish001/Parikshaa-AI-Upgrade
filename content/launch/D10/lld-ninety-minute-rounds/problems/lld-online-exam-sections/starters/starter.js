class Clock {
  now() {
    throw new Error("write now in your class");
  }
}

class Question {
  check(answer) {
    throw new Error("write check in your class");
  }
}

class ChoiceQuestion extends Question {
  constructor(right, marks, penalty) {
    super(); // TODO
  }

  check(answer) {
    return 0;
  }
}

class RangeQuestion extends Question {
  constructor(low, high, marks) {
    super();
  }

  check(answer) {
    return 0;
  }
}

class Exam {
  constructor(clock) {}
  addSection(name, minutes) {
    return false;
  }

  addQuestion(section, id, question) {
    return false;
  }

  start(student) {
    return false;
  }

  answer(student, id, text) {
    return false;
  }

  next(student) {
    return false;
  }

  replaceQuestion(id, question) {
    return false;
  }

  openSection(student) {
    return "";
  }

  minutesLeft(student) {
    return 0;
  }

  report(student) {
    return [];
  }

  ranking() {
    return [];
  }
}

// ---- The program around your classes. ----
class HandClock extends Clock {
  minute = 0;
  now() {
    return this.minute;
  }
}

class Essay extends Question {
  constructor(most) {
    super();
    this.most = most;
  }

  check(answer) {
    return Math.min(this.most, answer.length);
  }
}

function question(kind, a, b, c) {
  if (kind === "choice") return new ChoiceQuestion(a, Number(b), Number(c));
  return kind === "range" ? new RangeQuestion(Number(a), Number(b), Number(c)) : new Essay(Number(a));
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const clock = new HandClock();
const exams = new Map([["main", new Exam(clock)]]);
let e = exams.get("main");
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "exam") {
    if (!exams.has(a[0])) exams.set(a[0], new Exam(clock));
    e = exams.get(a[0]);
  } else if (name === "pass") clock.minute += Number(a[0]);
  else if (name === "where") out.push(`${e.openSection(a[0])} ${e.minutesLeft(a[0])}`);
  else if (name === "report" || name === "ranking") out.push(e[name](...a).join(" ") || "-");
  else {
    let ok;
    if (name === "section") ok = e.addSection(a[0], Number(a[1]));
    else if (name === "add") ok = e.addQuestion(a[0], a[1], question(...a.slice(2)));
    else if (name === "replace") ok = e.replaceQuestion(a[0], question(...a.slice(1)));
    else ok = e[name](...a);
    out.push(ok ? "yes" : "no");
  }
}

console.log(out.join("\n"));
