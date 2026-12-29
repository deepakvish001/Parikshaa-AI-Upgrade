class Office {
  addressOf(school) {
    throw new Error("the program writes this one");
  }
}

class Form {
  constructor(office, school) {
    this.name = "-";
    this.grade = 0;
    this.school = school;
    this.address = office.addressOf(school);
  }
  setName(name) {
    this.name = name;
  }
  setGrade(grade) {
    this.grade = grade;
  }
  text() {
    return `${this.name} ${this.grade} ${this.school} ${this.address}`;
  }
  clone() {
    // a new Form with the same fields, without running the constructor
    return Object.assign(Object.create(Form.prototype), this);
  }
}

// ---- The program around your classes. ----
class CityOffice extends Office {
  places = new Map();
  calls = 0;
  addressOf(school) {
    this.calls++;
    return this.places.get(school) ?? "main-road";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const office = new CityOffice();
const forms = [];
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "fill") forms.push(new Form(office, a));
  else if (name === "clone") forms.push(forms[a - 1].clone());
  else if (name === "name") forms[a - 1].setName(b);
  else if (name === "grade") forms[a - 1].setGrade(Number(b));
  else if (name === "text") out.push(forms[a - 1].text());
  else if (name === "move") office.places.set(a, b);
  else out.push(office.calls);
}
console.log(out.join("\n"));
