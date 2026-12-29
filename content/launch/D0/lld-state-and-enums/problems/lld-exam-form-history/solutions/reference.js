const State = Object.freeze({ DRAFT: "DRAFT", SUBMITTED: "SUBMITTED", CORRECTED: "CORRECTED", LOCKED: "LOCKED" });
const Result = Object.freeze({
  OK: "OK",
  WRONG_STATE: "WRONG_STATE",
  WRONG_PERSON: "WRONG_PERSON",
  NO_CENTRE: "NO_CENTRE",
});

class Move {
  constructor(who, before, after) {
    this.who = who;
    this.before = before;
    this.after = after;
    Object.freeze(this);
  }
}

class ExamForm {
  #student;
  #centre = "";
  #state = State.DRAFT;
  #history = [];
  constructor(student) {
    this.#student = student;
  }
  setCentre(who, centre) {
    if (this.#state !== State.DRAFT) return Result.WRONG_STATE;
    if (who !== this.#student) return Result.WRONG_PERSON;
    this.#centre = centre;
    return Result.OK;
  }
  submit(who) {
    if (this.#state !== State.DRAFT) return Result.WRONG_STATE;
    if (who !== this.#student) return Result.WRONG_PERSON;
    if (this.#centre === "") return Result.NO_CENTRE;
    return this.#move(who, State.SUBMITTED);
  }
  correct(who, centre) {
    if (this.#state !== State.SUBMITTED) return Result.WRONG_STATE;
    if (who !== this.#student) return Result.WRONG_PERSON;
    this.#centre = centre;
    return this.#move(who, State.CORRECTED);
  }
  lock(who) {
    if (this.#state !== State.SUBMITTED && this.#state !== State.CORRECTED) return Result.WRONG_STATE;
    if (who === this.#student) return Result.WRONG_PERSON;
    return this.#move(who, State.LOCKED);
  }
  unlock(who) {
    if (this.#state !== State.LOCKED) return Result.WRONG_STATE;
    const locked = this.#history[this.#history.length - 1];
    if (who !== locked.who) return Result.WRONG_PERSON;
    return this.#move(who, locked.before);
  }
  state() {
    return this.#state;
  }
  centre() {
    return this.#centre;
  }
  history() {
    return [...this.#history];
  }
  #move(who, after) {
    this.#history.push(new Move(who, this.#state, after));
    this.#state = after;
    return Result.OK;
  }
}

// ---- The program around your class. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const forms = new Map();
for (const row of rows.slice(1)) {
  const [command, id, who, town] = row.trim().split(" ");
  const form = forms.get(id);
  if (command === "form") forms.set(id, new ExamForm(who));
  else if (command === "state") out.push(form.state() + " " + (form.centre() || "-"));
  else if (command === "history") {
    const got = form.history();
    out.push(got.map((m) => `${m.who}:${m.before}>${m.after}`).join(" ") || "-");
    got.length = 0;
  } else if (command === "centre") out.push(form.setCentre(who, town));
  else if (command === "correct") out.push(form.correct(who, town));
  else if (command === "submit") out.push(form.submit(who));
  else if (command === "lock") out.push(form.lock(who));
  else out.push(form.unlock(who));
}
console.log(out.join("\n"));
