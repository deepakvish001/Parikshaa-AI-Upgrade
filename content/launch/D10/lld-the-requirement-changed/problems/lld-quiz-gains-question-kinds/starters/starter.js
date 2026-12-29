class Question {
  pointsFor(text) {
    throw new Error("write pointsFor in your class");
  }
}

class OneChoice extends Question {
  constructor(marks, right) {
    super();
    this.marks = marks;
    this.right = right;
  }

  pointsFor(text) {
    return 0; // TODO: the marking still sits in Quiz.mark
  }
}

class NumberAnswer extends Question {
  constructor(marks, low, high) {
    super();
    this.marks = marks;
    this.low = low;
    this.high = high;
  }

  pointsFor(text) {
    return 0;
  }
}

class ManyChoice extends Question {
  constructor(marks, right) {
    super(); // new
  }

  pointsFor(text) {
    return 0;
  }
}

class Quiz {
  constructor() {
    this.questions = new Map();
    this.points = new Map(); // "student id" -> points of the last answer
    this.totals = new Map(); // student -> running total
  }

  addQuestion(id, question, penalty) {
    if (this.questions.has(id)) return false;
    this.questions.set(id, question); // new: the penalty
    return true;
  }

  replaceQuestion(id, question) {
    return false; // new
  }

  mark(question, text) {
    if (question instanceof OneChoice) {
      return text === question.right ? question.marks : 0;
    }

    if (question instanceof NumberAnswer) {
      if (!/^[0-9]+$/.test(text)) return 0;
      const value = Number(text);
      return question.low <= value && value <= question.high ? question.marks : 0;
    }

    return 0;
  }

  answer(student, id, text) {
    if (!this.questions.has(id)) return false;
    const got = this.mark(this.questions.get(id), text);
    const key = student + " " + id;
    const before = this.points.get(key) ?? 0;
    this.totals.set(student, (this.totals.get(student) ?? 0) - before + got);
    this.points.set(key, got);
    return true;
  }

  clear(student, id) {
    return false; // new
  }

  score(student) {
    return this.totals.get(student) ?? 0;
  }

  ranking() {
    const names = [...this.totals.keys()].sort();
    return names.sort((a, b) => this.score(b) - this.score(a));
  }
}

// ---- The program around your classes. ----
class LengthAnswer extends Question {
  constructor(marks, size) {
    super();
    this.marks = marks;
    this.size = size;
  }

  pointsFor(text) {
    return text.length === this.size ? this.marks : 0;
  }
}

function question([kind, marks, a, b]) {
  if (kind === "one") return new OneChoice(Number(marks), a);
  if (kind === "number") return new NumberAnswer(Number(marks), Number(a), Number(b));
  if (kind === "many") return new ManyChoice(Number(marks), a);
  return new LengthAnswer(Number(marks), Number(a));
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const yes = (done) => out.push(done ? "yes" : "no");
let quiz = new Quiz();
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "new") quiz = new Quiz();
  else if (name === "add") yes(quiz.addQuestion(a[0], question(a.slice(2)), Number(a[1])));
  else if (name === "replace") yes(quiz.replaceQuestion(a[0], question(a.slice(1))));
  else if (name === "answer") yes(quiz.answer(a[0], a[1], a[2]));
  else if (name === "clear") yes(quiz.clear(a[0], a[1]));
  else if (name === "score") out.push(quiz.score(a[0]) + 0);
  else out.push(quiz.ranking().join(" ") || "-");
}

console.log(out.join("\n"));
