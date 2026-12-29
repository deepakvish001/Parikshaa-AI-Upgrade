class ClassRegister {
  constructor() {} // TODO
  add(name) {
    return false;
  }

  remove(name) {
    return false;
  }

  rollNumber(name) {
    return 0;
  }

  names() {
    return [];
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let register = new ClassRegister();
let mine = [];
for (const row of rows.slice(1)) {
  const [name, who] = row.trim().split(" ");
  if (name === "new") register = new ClassRegister();
  else if (name === "add") out.push(register.add(who) ? "yes" : "no");
  else if (name === "remove") out.push(register.remove(who) ? "yes" : "no");
  else if (name === "roll") out.push(register.rollNumber(who));
  else if (name === "write") mine.push(who);
  else if (name === "cut") mine.shift();
  else {
    if (name === "names") mine = register.names();
    out.push(mine.join(" ") || "-");
  }
}

console.log(out.join("\n"));
