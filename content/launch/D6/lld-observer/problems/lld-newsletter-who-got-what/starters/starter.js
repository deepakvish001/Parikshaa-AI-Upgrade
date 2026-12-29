class Subscriber {
  receive(issue) {
    throw new Error("write receive in your class");
  }
}

class Inbox extends Subscriber {
  receive(issue) {} // TODO
  received() {
    return [];
  }
}

class Newsletter {
  join(subscriber) {
    return false;
  }

  leave(subscriber) {
    return false;
  }

  publish(issue) {
    return 0;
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
