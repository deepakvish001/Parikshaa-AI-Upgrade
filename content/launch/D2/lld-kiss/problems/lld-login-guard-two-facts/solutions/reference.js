class LoginGuard {
  #limit;
  #wait;
  #wrongTries = 0;
  #lockedUntil = 0;
  constructor(limit, wait) {
    this.#limit = limit;
    this.#wait = wait;
  }
  tryLogin(right, now) {
    if (this.secondsLeft(now) > 0) return "locked";
    if (right) {
      this.#wrongTries = 0;
      return "in";
    }
    this.#wrongTries++;
    if (this.#wrongTries >= this.#limit) {
      this.#lockedUntil = now + this.#wait;
      this.#wrongTries = 0;
    }
    return "wrong";
  }
  secondsLeft(now) {
    return Math.max(0, this.#lockedUntil - now);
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
