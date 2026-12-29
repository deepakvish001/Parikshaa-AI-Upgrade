class Drink {
  prepare(cups) {
    return []; // TODO
  }

  brew(cups) {
    throw new Error("write brew in your class");
  }

  finish(cups) {
    throw new Error("write finish in your class");
  }
}

class Tea extends Drink {
  brew(cups) {
    return "";
  }

  finish(cups) {
    return "";
  }
}

class Coffee extends Drink {
  brew(cups) {
    return "";
  }

  finish(cups) {
    return "";
  }
}

// ---- The program around your classes. ----
class Sharbat extends Drink {
  calls = 0;
  brew(cups) {
    return `crush-${++this.calls}`;
  }

  finish(cups) {
    return `ice-${++this.calls}`;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const drinks = { tea: new Tea(), coffee: new Coffee(), sharbat: new Sharbat() };
const out = [];
for (const row of rows.slice(1)) {
  const [kind, cups] = row.trim().split(" ");
  const steps = drinks[kind].prepare(Number(cups));
  out.push(steps.join(" ") || "-");
  steps.push("served");
}

console.log(out.join("\n"));
