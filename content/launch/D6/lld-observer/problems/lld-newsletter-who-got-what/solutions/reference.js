class Subscriber {
  receive(issue) {
    throw new Error("write receive in your class");
  }
}

class Inbox extends Subscriber {
  #issues = [];
  receive(issue) {
    this.#issues.push(issue);
  }
  received() {
    return [...this.#issues];
  }
}

class Newsletter {
  #subscribers = [];
  join(subscriber) {
    if (this.#subscribers.includes(subscriber)) return false;
    this.#subscribers.push(subscriber);
    return true;
  }
  leave(subscriber) {
    const at = this.#subscribers.indexOf(subscriber);
    if (at < 0) return false;
    this.#subscribers.splice(at, 1);
    return true;
  }
  publish(issue) {
    for (const s of this.#subscribers) s.receive(issue);
    return this.#subscribers.length;
  }
}

// ---- The program around your classes. ----
class Bell extends Subscriber {
  constructor(name, rung) {
    super();
    this.name = name;
    this.rung = rung;
  }
  receive(issue) {
    this.rung.push(this.name);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const paper = new Newsletter();
const people = new Map();
const rung = [];
for (const row of rows.slice(1)) {
  const [command, word] = row.trim().split(" ");
  if (command === "inbox") people.set(word, new Inbox());
  else if (command === "bell") people.set(word, new Bell(word, rung));
  else if (command === "join") out.push(paper.join(people.get(word)) ? "yes" : "no");
  else if (command === "leave") out.push(paper.leave(people.get(word)) ? "yes" : "no");
  else if (command === "publish") {
    rung.length = 0;
    const told = paper.publish(word);
    out.push([told, ...rung].join(" "));
  } else {
    const issues = people.get(word).received();
    out.push(issues.join(" ") || "-");
    issues.length = 0;
  }
}
console.log(out.join("\n"));
