class Result {
  // kind is "right", "wrong" or "closed".
  constructor(kind, gained, score, lives, over) {
    this.kind = kind;
    this.gained = gained;
    this.score = score;
    this.lives = lives;
    this.over = over;
  }
}

class Presenter {
  show(result) {
    throw new Error("write show in your class");
  }
}

class Quiz {
  #key;
  #lives;
  #at = 0;
  #score = 0;
  #lastRight = false;
  constructor(key, lives) {
    this.#key = key;
    this.#lives = lives;
  }
  answer(letter) {
    if (this.#over()) return this.#result("closed", 0);
    const right = this.#key[this.#at] === letter;
    const gained = !right ? 0 : this.#lastRight ? 15 : 10;
    this.#score += gained;
    if (!right) this.#lives--;
    this.#lastRight = right;
    this.#at++;
    return this.#result(right ? "right" : "wrong", gained);
  }
  #over() {
    return this.#at === this.#key.length || this.#lives === 0;
  }
  #result(kind, gained) {
    return new Result(kind, gained, this.#score, this.#lives, this.#over());
  }
}

class EnglishPresenter extends Presenter {
  show({ kind, gained, score, lives, over }) {
    if (kind === "closed") return `the quiz is over, score ${score}`;
    const text =
      kind === "right"
        ? `right, ${gained} points, score ${score}`
        : `wrong, ${lives} ${lives === 1 ? "life" : "lives"} left`;
    return over ? `${text} - the end, score ${score}` : text;
  }
}

class HinglishPresenter extends Presenter {
  show({ kind, gained, score, lives, over }) {
    if (kind === "closed") return `quiz khatam hai, score ${score}`;
    const text = kind === "right" ? `sahi, ${gained} ank, score ${score}` : `galat, ${lives} jaan baaki`;
    return over ? `${text} - samaapt, score ${score}` : text;
  }
}

// ---- The program around your classes. ----
class CodePresenter extends Presenter {
  show(r) {
    return `${r.kind} ${r.gained} ${r.score} ${r.lives} ${r.over ? "yes" : "no"}`;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const presenters = { en: new EnglishPresenter(), hi: new HinglishPresenter(), code: new CodePresenter() };
let chosen = presenters.en;
const quizzes = [];
const first = [];
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "quiz") {
    quizzes.push(new Quiz(a[0], Number(a[1])));
    first.push(null);
  } else if (name === "say") {
    chosen = presenters[a[0]];
  } else {
    const i = Number(a[0]) - 1;
    if (name === "again") {
      out.push(first[i] ? chosen.show(first[i]) : "-");
      continue;
    }
    const result = quizzes[i].answer(a[1]);
    first[i] = first[i] || result;
    if (name === "try") out.push(chosen.show(result));
    else for (const p of Object.values(presenters)) out.push(p.show(result));
  }
}
console.log(out.join("\n"));
