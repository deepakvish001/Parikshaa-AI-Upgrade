class LoginGuard {
  #firstWrong = false;
  #secondWrong = false;
  #thirdWrong = false;
  #isLocked = false;
  #timeKnown = false;
  #justOpened = false;
  #lockTime = 0;
  constructor(limit, wait) {}
  tryLogin(right, now) {
    if (this.#isLocked && this.#timeKnown) {
      if (now - this.#lockTime < 30) return "locked";
      this.#isLocked = false;
      this.#timeKnown = false;
      this.#justOpened = true;
    }

    if (this.#justOpened) {
      this.#firstWrong = this.#secondWrong = this.#thirdWrong = false;
      this.#justOpened = false;
    }

    if (right) {
      this.#firstWrong = this.#secondWrong = false;
      return "in";
    }

    if (!this.#firstWrong) this.#firstWrong = true;
    else if (!this.#secondWrong) this.#secondWrong = true;
    else this.#thirdWrong = true;
    if (this.#thirdWrong) {
      this.#isLocked = true;
      this.#timeKnown = true;
      this.#lockTime = now;
    }

    return "wrong";
  }

  secondsLeft(now) {
    return 0; // TODO
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const guards = new Map();
const out = [];
for (const row of rows.slice(1)) {
  const [command, name, ...rest] = row.trim().split(" ");
  const [a, b] = rest.map(Number);
  if (command === "guard") guards.set(name, new LoginGuard(a, b));
  else if (command === "left") out.push(guards.get(name).secondsLeft(a));
  else out.push(guards.get(name).tryLogin(command === "right", a));
}

console.log(out.join("\n"));
