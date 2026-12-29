class Way {
  deliver(text) {
    throw new Error("write deliver in your class");
  }
}

// The old classes: the student writes and sends the SMS, the office has one phone.
class Student {
  #name;
  #marks = new Map();
  constructor(name) {
    this.#name = name;
  }

  name() {
    return this.#name;
  }

  addMark(subject, mark) {
    this.#marks.set(subject, mark);
  }

  average() {
    const all = [...this.#marks.values()];
    return all.length ? Math.floor(all.reduce((a, b) => a + b, 0) / all.length) : 0;
  }

  passed() {
    return this.#marks.size > 0 && [...this.#marks.values()].every((m) => m >= 35);
  }

  sendSms(phone) {
    return phone.deliver(`${this.#name} ${this.average()} ${this.passed() ? "pass" : "fail"}`);
  }
}

class ResultOffice {
  #phone = null;
  addWay(way) {
    this.#phone = way; // TODO: there may be many ways now
  }

  send(student) {
    if (this.#phone === null) return 0;
    return student.sendSms(this.#phone) ? 1 : 0;
  }
}

// ---- The program around your classes. ----
const out = [];

class LimitedWay extends Way {
  constructor(kind, limit) {
    super();
    this.kind = kind;
    this.left = limit;
  }

  deliver(text) {
    if (this.left === 0) return false;
    this.left--;
    out.push(`${this.kind}: ${text}`);
    return true;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const offices = { day: new ResultOffice(), night: new ResultOffice() };
const students = new Map();
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "way") {
    offices[a[0]].addWay(new LimitedWay(a[1], Number(a[2])));
    continue;
  }

  const who = name === "send" ? a[1] : a[0];
  if (!students.has(who)) students.set(who, new Student(who));
  const student = students.get(who);
  if (name === "mark") student.addMark(a[1], Number(a[2]));
  else if (name === "average") out.push(student.average());
  else {
    const sent = offices[a[0]].send(student);
    out.push(`sent ${sent}`);
  }
}

console.log(out.join("\n"));
