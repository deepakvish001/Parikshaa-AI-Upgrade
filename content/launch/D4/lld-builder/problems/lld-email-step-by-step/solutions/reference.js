class Email {
  #to;
  #cc;
  #subject;
  #lines;
  constructor(to, cc, subject, lines) {
    this.#to = [...to];
    this.#cc = [...cc];
    this.#subject = subject;
    this.#lines = [...lines];
  }
  show() {
    const words = (a) => a.join(" ") || "-";
    return `to ${words(this.#to)} cc ${words(this.#cc)} subject ${this.#subject} body ${words(this.#lines)}`;
  }
}

class EmailBuilder {
  #to = [];
  #cc = [];
  #lines = [];
  #subject = "no-subject";
  to(name) {
    this.#to.push(name);
    return this;
  }
  cc(name) {
    this.#cc.push(name);
    return this;
  }
  subject(word) {
    this.#subject = word;
    return this;
  }
  line(word) {
    this.#lines.push(word);
    return this;
  }
  build() {
    if (this.#to.length === 0) throw new Error("an email needs a receiver");
    return new Email(this.#to, this.#cc, this.#subject, this.#lines);
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const drafts = { a: new EmailBuilder(), b: new EmailBuilder(), c: new EmailBuilder() };
for (const row of rows.slice(1)) {
  const [name, d, x, y] = row.trim().split(" ");
  if (name === "new") drafts[d] = new EmailBuilder();
  else if (name === "to") drafts[d].to(x);
  else if (name === "cc") drafts[d].cc(x);
  else if (name === "subject") drafts[d].subject(x);
  else if (name === "line") drafts[d].line(x);
  else if (name === "hurry") drafts[d].to(x).subject(y).line("reply-soon");
  else {
    try {
      out.push(drafts[d].build().show());
    } catch (e) {
      out.push("refused");
    }
  }
}
console.log(out.join("\n"));
