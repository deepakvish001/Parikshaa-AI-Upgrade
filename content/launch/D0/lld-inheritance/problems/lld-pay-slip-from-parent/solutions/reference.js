class Employee {
  #basic;
  #leave = 0;
  constructor(basic) {
    this.#basic = basic;
  }
  takeLeave(days) {
    this.#leave = Math.min(30, this.#leave + days);
  }
  parts() {
    const left = (this.#basic / 30) * (30 - this.#leave);
    return [left, Math.floor((left * 20) / 100)];
  }
  pay() {
    return this.parts().reduce((sum, part) => sum + part, 0);
  }
  slip() {
    return `${this.parts().join(" + ")} = ${this.pay()}`;
  }
}

class Manager extends Employee {
  #team;
  constructor(basic, team) {
    super(basic);
    this.#team = team;
  }
  parts() {
    return [...super.parts(), 500 * this.#team];
  }
}

class Salesperson extends Employee {
  #sales;
  constructor(basic, sales) {
    super(basic);
    this.#sales = sales;
  }
  parts() {
    return [...super.parts(), Math.floor((this.#sales * 2) / 100)];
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
