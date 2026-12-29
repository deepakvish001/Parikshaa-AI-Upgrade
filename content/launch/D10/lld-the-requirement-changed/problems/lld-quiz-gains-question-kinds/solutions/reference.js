class Question {
  pointsFor(text) {
    throw new Error("write pointsFor in your class");
  }
}

class OneChoice extends Question {
  #marks;
  #right;
  constructor(marks, right) {
    super();
    this.#marks = marks;
    this.#right = right;
  }
  pointsFor(text) {
    return text === this.#right ? this.#marks : 0;
  }
}

class NumberAnswer extends Question {
  #marks;
  #low;
  #high;
  constructor(marks, low, high) {
    super();
    this.#marks = marks;
    this.#low = low;
    this.#high = high;
  }
  pointsFor(text) {
    const value = /^[0-9]+$/.test(text) ? Number(text) : -1;
    return this.#low <= value && value <= this.#high ? this.#marks : 0;
  }
}

class ManyChoice extends Question {
  #marks;
  #right;
  constructor(marks, right) {
    super();
    this.#marks = marks;
    this.#right = new Set(right);
  }
  pointsFor(text) {
    const chosen = [...new Set(text)];
    if (!chosen.every((letter) => this.#right.has(letter))) return 0;
    return Math.floor((this.#marks * chosen.length) / this.#right.size);
  }
}

class Quiz {
  #questions = new Map(); // id -> { question, penalty }
  #answers = new Map(); // student -> Map of id to text
  addQuestion(id, question, penalty) {
    if (this.#questions.has(id)) return false;
    this.#questions.set(id, { question, penalty });
    return true;
  }
  replaceQuestion(id, question) {
    if (!this.#questions.has(id)) return false;
    this.#questions.get(id).question = question;
    return true;
  }
  answer(student, id, text) {
    if (!this.#questions.has(id)) return false;
    if (!this.#answers.has(student)) this.#answers.set(student, new Map());
    this.#answers.get(student).set(id, text);
    return true;
  }
  clear(student, id) {
    return this.#answers.has(student) && this.#answers.get(student).delete(id);
  }
  score(student) {
    let sum = 0;
    for (const [id, text] of this.#answers.get(student) ?? []) sum += this.#worth(id, text);
    return sum;
  }
  ranking() {
    const scores = new Map([...this.#answers.keys()].map((name) => [name, this.score(name)]));
    return [...scores.keys()].sort().sort((a, b) => scores.get(b) - scores.get(a));
  }
  #worth(id, text) {
    const { question, penalty } = this.#questions.get(id);
    const points = question.pointsFor(text);
    return points > 0 ? points : -penalty;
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
