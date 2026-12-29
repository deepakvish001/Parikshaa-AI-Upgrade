class Employee {
  constructor(basic) {} // TODO
  takeLeave(days) {}
  parts() {
    return [];
  }

  pay() {
    return 0;
  }

  slip() {
    return "";
  }
}

class Manager extends Employee {
  constructor(basic, team) {
    super(basic);
  }

  parts() {
    return [];
  }
}

class Salesperson extends Employee {
  constructor(basic, sales) {
    super(basic);
  }

  parts() {
    return [];
  }
}

// ---- The program around your classes. ----
class Director extends Manager {
  parts() {
    return [...super.parts(), 5000];
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const kinds = { employee: Employee, manager: Manager, sales: Salesperson, director: Director };
const staff = new Map();
const out = [];
for (const row of rows.slice(1)) {
  const [word, name, ...rest] = row.trim().split(" ");
  const a = rest.map(Number);
  if (kinds[word]) staff.set(name, new kinds[word](...a));
  else if (word === "leave") staff.get(name).takeLeave(a[0]);
  else if (word === "parts") {
    const got = staff.get(name).parts();
    out.push(got.join(" "));
    got.length = 0;
  } else out.push(word === "pay" ? staff.get(name).pay() : staff.get(name).slip());
}

console.log(out.join("\n"));
