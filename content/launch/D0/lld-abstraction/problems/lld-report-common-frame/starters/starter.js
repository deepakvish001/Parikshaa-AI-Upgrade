class Report {
  title() {
    throw new Error("write title in your class");
  }

  body() {
    throw new Error("write body in your class");
  }

  render() {
    return []; // TODO
  }
}

class SalesReport extends Report {
  title() {
    return "";
  }

  body() {
    return [];
  }

  addSale(item, amount) {}
}

class AbsentReport extends Report {
  constructor(names) {
    super();
  }

  title() {
    return "";
  }

  body() {
    return [];
  }

  present(name) {}
}

// ---- The program around your classes. ----
class VisitsReport extends Report {
  calls = 0;
  title() {
    return "visits";
  }

  body() {
    this.calls += 1;
    return [`asked ${this.calls}`];
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let names = [];
const reports = { sales: new SalesReport(), absent: new AbsentReport(names), visits: new VisitsReport() };
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "sale") reports.sales.addSale(a[0], Number(a[1]));
  else if (name === "class") {
    names = a;
    reports.absent = new AbsentReport(names);
  } else if (name === "present") reports.absent.present(a[0]);
  else if (name === "join") names.push(a[0]);
  else out.push(...reports[a[0]].render());
}

console.log(out.join("\n"));
