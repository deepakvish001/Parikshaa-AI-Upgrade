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

class OldQuiz {
  // The old quiz. It works, but its rules read the words of the screen.
  constructor(key, lives) {
    this.key = key;
    this.lives = lives;
    this.at = 0;
    this.score = 0;
    this.last = "";
  }

  answer(letter) {
    if (this.at === this.key.length || this.lives === 0) return `the quiz is over, score ${this.score}`;
    if (this.key[this.at] === letter) {
      const gained = this.last.startsWith("right") ? 15 : 10;
      this.score += gained;
      this.last = `right, ${gained} points, score ${this.score}`;
    } else {
      this.lives--;
      this.last = `wrong, ${this.lives} ${this.lives === 1 ? "life" : "lives"} left`;
    }

    this.at++;
    if (this.at === this.key.length || this.lives === 0) this.last += ` - the end, score ${this.score}`;
    return this.last;
  }
}

class Quiz {
  constructor(key, lives) {} // TODO
  answer(letter) {
    return new Result("closed", 0, 0, 0, true);
  }
}

class EnglishPresenter extends Presenter {
  show(result) {
    return "";
  }
}

class HinglishPresenter extends Presenter {
  show(result) {
    return "";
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
