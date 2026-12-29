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
  constructor(student) {} // TODO
  setCentre(who, centre) {
    return Result.WRONG_STATE;
  }

  submit(who) {
    return Result.WRONG_STATE;
  }

  correct(who, centre) {
    return Result.WRONG_STATE;
  }

  lock(who) {
    return Result.WRONG_STATE;
  }

  unlock(who) {
    return Result.WRONG_STATE;
  }

  state() {
    return State.DRAFT;
  }

  centre() {
    return "";
  }

  history() {
    return [];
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
