class Answers {
  ask(user, question) {
    throw new Error("write ask in your class");
  }
}

class Clock {
  today() {
    throw new Error("write today in your class");
  }
}

class LimitedAnswers extends Answers {
  #real;
  #clock;
  #limit;
  #day;
  #used = new Map();
  #refused = new Map();
  constructor(real, clock, limit) {
    super();
    this.#real = real;
    this.#clock = clock;
    this.#limit = limit;
    this.#day = clock.today();
  }
  #startNewDay() {
    if (this.#clock.today() === this.#day) return;
    this.#day = this.#clock.today();
    this.#used.clear();
  }
  ask(user, question) {
    if (this.used(user) >= this.#limit) {
      this.#refused.set(user, this.refused(user) + 1);
      return "limit";
    }
    const reply = this.#real.ask(user, question);
    if (reply !== "busy") this.#used.set(user, this.used(user) + 1);
    return reply;
  }
  used(user) {
    this.#startNewDay();
    return this.#used.get(user) ?? 0;
  }
  refused(user) {
    return this.#refused.get(user) ?? 0;
  }
  topUsers(k) {
    this.#startNewDay();
    return [...this.#used.keys()]
      .sort()
      .sort((a, b) => this.#used.get(b) - this.#used.get(a))
      .slice(0, k);
  }
}

// ---- The program around your classes. ----
class Days extends Clock {
  day = 1;
  today() {
    return this.day;
  }
}

class DoubtService extends Answers {
  busy = false;
  reached = 0;
  ask(user, question) {
    this.reached++;
    return this.busy ? "busy" : `${user}/${question}`;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const days = new Days();
const service = new DoubtService();
const made = new Map();
for (const row of rows.slice(1)) {
  const [cmd, a, b, c] = row.trim().split(" ");
  if (cmd === "limiter") made.set(a, new LimitedAnswers(service, days, Number(b)));
  else if (cmd === "over") made.set(a, new LimitedAnswers(made.get(c), days, Number(b)));
  else if (cmd === "ask") out.push(made.get(a).ask(b, c));
  else if (cmd === "used") out.push(made.get(a).used(b));
  else if (cmd === "refused") out.push(made.get(a).refused(b));
  else if (cmd === "top") out.push(made.get(a).topUsers(Number(b)).join(" ") || "-");
  else if (cmd === "day") days.day += Number(a);
  else if (cmd === "busy") service.busy = a === "on";
  else out.push(service.reached);
}
console.log(out.join("\n"));
