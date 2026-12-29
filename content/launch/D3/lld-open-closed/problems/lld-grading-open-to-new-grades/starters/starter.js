class Grade {
  name() {
    throw new Error("write name in your class");
  }

  fits(marks) {
    throw new Error("write fits in your class");
  }
}

class AtLeast extends Grade {
  constructor(name, least) {
    super(); // TODO
  }

  name() {
    return "";
  }

  fits(marks) {
    return false;
  }
}

class GradePolicy {
  addGrade(grade) {} // there is no place for it yet
  gradeOf(marks) {
    if (marks >= 75) return "a";
    if (marks >= 60) return "b";
    if (marks >= 40) return "c";
    return "f";
  }

  names() {
    return ["a", "b", "c"];
  }
}

// ---- The program around your classes. ----
class Between extends Grade {
  constructor(name, low, high) {
    super();
    this.label = name;
    this.low = low;
    this.high = high;
  }

  name() {
    return this.label;
  }

  fits(marks) {
    return this.low <= marks && marks <= this.high;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let policy = new GradePolicy();
for (const row of rows.slice(1)) {
  const [command, a, b, c] = row.trim().split(" ");
  if (command === "new") policy = new GradePolicy();
  else if (command === "atleast") policy.addGrade(new AtLeast(a, Number(b)));
  else if (command === "between") policy.addGrade(new Between(a, Number(b), Number(c)));
  else if (command === "grade") out.push(policy.gradeOf(Number(a)));
  else out.push(policy.names().join(" "));
}

console.log(out.join("\n"));
