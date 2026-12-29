class Step {
  constructor(name, word) {
    this.name = name;
    this.word = word;
  }
}

class EditorCommand {
  name() {
    throw new Error("write name in your class");
  }

  run(text, word) {
    throw new Error("write run in your class");
  }
}

class Append extends EditorCommand {
  name() {
    return "append";
  }

  run(text, word) {
    return text; // TODO
  }
}

class Cut extends EditorCommand {
  name() {
    return "cut";
  }

  run(text, word) {
    return text;
  }
}

class Editor {
  install(command) {
    return false;
  }

  remove(name) {
    return false;
  }

  run(steps) {
    return false;
  }

  text() {
    return "";
  }

  names() {
    return [];
  }

  unknown() {
    return [];
  }
}

// ---- The program around your classes. ----
class Reverse extends EditorCommand {
  name() {
    return "reverse";
  }

  run(text, word) {
    return [...text].reverse().join("");
  }
}

class Stamp extends EditorCommand {
  constructor() {
    super();
    this.runs = 0;
  }

  name() {
    return "stamp";
  }

  run(text, word) {
    return text + ++this.runs;
  }
}

class Tag extends EditorCommand {
  constructor(label) {
    super();
    this.label = label;
  }

  name() {
    return this.label;
  }

  run(text, word) {
    return this.label + text;
  }
}

const kinds = { append: Append, cut: Cut, reverse: Reverse, stamp: Stamp };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let editor = new Editor();
for (const row of rows.slice(1)) {
  const [word, ...rest] = row.trim().split(" ");
  if (word === "new") editor = new Editor();
  else if (word === "plug") out.push(editor.install(new kinds[rest[0]]()) ? "added" : "taken");
  else if (word === "tag") out.push(editor.install(new Tag(rest[0])) ? "added" : "taken");
  else if (word === "unplug") out.push(editor.remove(rest[0]) ? "removed" : "absent");
  else if (word === "run") {
    const steps = [];
    for (let i = 1; i < rest.length; i += 2) steps.push(new Step(rest[i], rest[i + 1]));
    out.push(editor.run(steps) ? "done" : "unknown");
  } else if (word === "text") out.push(editor.text() || "-");
  else {
    const got = word === "names" ? editor.names() : editor.unknown();
    out.push(got.join(" ") || "-");
    got.length = 0;
  }
}

console.log(out.join("\n"));
