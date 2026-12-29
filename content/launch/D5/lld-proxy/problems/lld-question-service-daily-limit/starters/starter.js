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
  constructor(real, clock, limit) {
    super(); // TODO
  }

  ask(user, question) {
    return "";
  }

  used(user) {
    return 0;
  }

  refused(user) {
    return 0;
  }

  topUsers(k) {
    return [];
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
