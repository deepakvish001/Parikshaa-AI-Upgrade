class Drink {
  prepare(cups) {
    if (cups === 0) return [];
    return [`boil-${cups}`, this.brew(cups), `pour-${cups}`, this.finish(cups)];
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
    return `leaves-${2 * cups}`;
  }
  finish(cups) {
    return `milk-${cups}`;
  }
}

class Coffee extends Drink {
  brew(cups) {
    return `powder-${cups}`;
  }
  finish(cups) {
    return `sugar-${3 * cups}`;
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
