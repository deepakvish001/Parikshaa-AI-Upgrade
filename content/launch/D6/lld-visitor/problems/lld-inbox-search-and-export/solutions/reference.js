class MessageVisitor {
  visitText(message) {}
  visitVoice(message) {}
  visitForward(message) {}
}

class TextMessage {
  constructor(sender, words) {
    this.sender = sender;
    this.words = words;
  }
  accept(visitor) {
    visitor.visitText(this);
  }
}

class VoiceMessage {
  constructor(sender, seconds) {
    this.sender = sender;
    this.seconds = seconds;
  }
  accept(visitor) {
    visitor.visitVoice(this);
  }
}

class ForwardMessage {
  constructor(sender, inner) {
    this.sender = sender;
    this.inner = inner;
  }
  accept(visitor) {
    visitor.visitForward(this);
  }
}

class Inbox {
  #messages = [];
  add(message) {
    this.#messages.push(message);
  }
  visit(visitor) {
    for (const message of this.#messages) message.accept(visitor);
  }
}

class CountVisitor extends MessageVisitor {
  #texts = 0;
  #voices = 0;
  #forwards = 0;
  visitText(message) {
    this.#texts++;
  }
  visitVoice(message) {
    this.#voices++;
  }
  visitForward(message) {
    this.#forwards++;
  }
  texts() {
    return this.#texts;
  }
  voices() {
    return this.#voices;
  }
  forwards() {
    return this.#forwards;
  }
}

class SearchVisitor extends MessageVisitor {
  #word;
  #place = 0;
  #found = [];
  constructor(word) {
    super();
    this.#word = word;
  }
  #next(holds) {
    this.#place++;
    if (holds) this.#found.push(this.#place);
  }
  visitText(message) {
    this.#next(message.words.includes(this.#word));
  }
  visitVoice(message) {
    this.#next(false);
  }
  visitForward(message) {
    const inside = new SearchVisitor(this.#word);
    message.inner.accept(inside);
    this.#next(inside.found().length > 0);
  }
  found() {
    return [...this.#found];
  }
}

class ExportVisitor extends MessageVisitor {
  #lines = [];
  visitText(message) {
    this.#lines.push(`${message.sender}:${message.words.join("+")}`);
  }
  visitVoice(message) {
    this.#lines.push(`${message.sender}:[${message.seconds}s]`);
  }
  visitForward(message) {
    const inside = new ExportVisitor();
    message.inner.accept(inside);
    this.#lines.push(`${message.sender}>${inside.lines()[0]}`);
  }
  lines() {
    return [...this.#lines];
  }
}

// ---- The program around your classes. ----
class PeopleVisitor extends MessageVisitor {
  people = new Set();
  visitText(message) {
    this.people.add(message.sender);
  }
  visitVoice(message) {
    this.people.add(message.sender);
  }
  visitForward(message) {
    this.people.add(message.sender);
    message.inner.accept(this);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const show = (items) => out.push(items.join(" ") || "-");
const boxes = new Map([["main", new Inbox()]]);
const sent = new Map([["main", []]]);
let at = "main";
const put = (message) => {
  sent.get(at).push(message);
  boxes.get(at).add(message);
};
for (const row of rows.slice(1)) {
  const [name, a, b, ...words] = row.trim().split(" ");
  if (name === "inbox") {
    at = a;
    if (!boxes.has(at)) {
      boxes.set(at, new Inbox());
      sent.set(at, []);
    }
  } else if (name === "text") put(new TextMessage(a, words));
  else if (name === "voice") put(new VoiceMessage(a, Number(b)));
  else if (name === "forward") put(new ForwardMessage(a, sent.get(at)[b - 1]));
  else if (name === "count") {
    const v = new CountVisitor();
    boxes.get(at).visit(v);
    show([v.texts(), v.voices(), v.forwards()]);
  } else if (name === "export") {
    const v = new ExportVisitor();
    boxes.get(at).visit(v);
    v.lines().push("scribble"); // the caller's own list
    show(v.lines());
  } else if (name === "people") {
    const v = new PeopleVisitor();
    boxes.get(at).visit(v);
    show([...v.people].sort());
  } else {
    const v = new SearchVisitor(a);
    for (const box of name === "search" ? [boxes.get(at)] : boxes.values()) box.visit(v);
    v.found().push(0);
    show(v.found());
  }
}
console.log(out.join("\n"));
