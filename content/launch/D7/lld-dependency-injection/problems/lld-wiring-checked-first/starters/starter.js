// A part has describe(). A maker is a function: maker(list of parts) returns a new part.
class Container {
  put(name, lifetime, needs, maker) {
    return false; // TODO
  }

  check() {
    return [];
  }

  start() {
    return false;
  }

  serve(name) {
    return null;
  }
}

// ---- The program around your classes. ----
let made = 0;

class Thing {
  constructor(name, needs) {
    this.text = `${name}#${++made}` + (needs.length ? `(${needs.map((x) => x.describe()).join(",")})` : "");
  }

  describe() {
    return this.text;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const needs = [];
let box = new Container();
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "new") box = new Container();
  else if (name === "put") {
    needs.push(...a.slice(3));
    out.push(box.put(a[0], a[1], needs, (parts) => new Thing(a[0], parts)) ? "yes" : "no");
    needs.length = 0;
  } else if (name === "check") out.push(box.check().join(" ") || "-");
  else if (name === "start") out.push(box.start() ? "yes" : "no");
  else {
    const part = box.serve(a[0]);
    out.push(part ? part.describe() : "nothing");
  }
}

console.log(out.join("\n"));
