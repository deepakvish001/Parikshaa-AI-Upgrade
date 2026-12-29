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
  #right;
  #marks;
  #penalty;
  constructor(right, marks, penalty) {
    super();
    this.#right = right;
    this.#marks = marks;
    this.#penalty = penalty;
  }
  check(answer) {
    return answer === this.#right ? this.#marks : -this.#penalty;
  }
}

class RangeQuestion extends Question {
  #low;
  #high;
  #marks;
  constructor(low, high, marks) {
    super();
    this.#low = low;
    this.#high = high;
    this.#marks = marks;
  }
  check(answer) {
    const inside = /^[0-9]+$/.test(answer) && this.#low <= Number(answer) && Number(answer) <= this.#high;
    return inside ? this.#marks : 0;
  }
}

// One student's way through the sections.
class Sitting {
  #sections;
  #at = 0;
  #began;
  constructor(sections, now) {
    this.#sections = sections;
    this.#began = now;
    this.answers = new Map();
  }
  get began() {
    return this.#began;
  }
  // The open section, or undefined when finished.
  section(now) {
    while (this.#at < this.#sections.length && now >= this.#began + this.#sections[this.#at].minutes) {
      this.#began += this.#sections[this.#at].minutes;
      this.#at += 1;
    }
    return this.#sections[this.#at];
  }
  leave(now) {
    this.#at += 1;
    this.#began = now;
  }
}

class Exam {
  #clock;
  #sections = [];
  #questions = new Map();
  #sittings = new Map();
  constructor(clock) {
    this.#clock = clock;
  }
  #sectionOf(student) {
    return this.#sittings.get(student)?.section(this.#clock.now());
  }
  addSection(name, minutes) {
    if (this.#sittings.size || this.#sections.some((s) => s.name === name)) return false;
    this.#sections.push({ name, minutes, ids: [] });
    return true;
  }
  addQuestion(section, id, question) {
    const home = this.#sections.find((s) => s.name === section);
    if (this.#sittings.size || !home || this.#questions.has(id)) return false;
    home.ids.push(id);
    this.#questions.set(id, question);
    return true;
  }
  start(student) {
    if (this.#sittings.has(student) || !this.#sections.length) return false;
    this.#sittings.set(student, new Sitting(this.#sections, this.#clock.now()));
    return true;
  }
  answer(student, id, text) {
    const section = this.#sectionOf(student);
    if (!section || !section.ids.includes(id)) return false;
    this.#sittings.get(student).answers.set(id, text);
    return true;
  }
  next(student) {
    if (!this.#sectionOf(student)) return false;
    this.#sittings.get(student).leave(this.#clock.now());
    return true;
  }
  replaceQuestion(id, question) {
    if (!this.#questions.has(id)) return false;
    this.#questions.set(id, question);
    return true;
  }
  openSection(student) {
    if (!this.#sittings.has(student)) return "absent";
    return this.#sectionOf(student)?.name ?? "done";
  }
  minutesLeft(student) {
    const section = this.#sectionOf(student);
    return section ? this.#sittings.get(student).began + section.minutes - this.#clock.now() : 0;
  }
  #marks(answers, section) {
    const given = section.ids.filter((id) => answers.has(id));
    return Math.max(0, given.reduce((sum, id) => sum + this.#questions.get(id).check(answers.get(id)), 0));
  }
  report(student) {
    if (this.openSection(student) !== "done") return [];
    const { answers } = this.#sittings.get(student);
    const marks = this.#sections.map((s) => this.#marks(answers, s));
    return [...marks, marks.reduce((a, b) => a + b, 0)];
  }
  ranking() {
    const done = [...this.#sittings.keys()].sort().filter((s) => this.openSection(s) === "done");
    const rows = done.map((name) => ({
      name,
      total: this.report(name).pop(),
      ended: this.#sittings.get(name).began,
    }));
    return rows.sort((a, b) => b.total - a.total || a.ended - b.ended).map((row) => row.name);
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
