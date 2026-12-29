class MoneyFormat {
  text(paise, parts) {
    throw new Error("write text in your class");
  }
}

class RupeeFormat extends MoneyFormat {
  text(paise, parts) {
    return ""; // TODO
  }
}

class Labels {
  // the four methods below do not use the format yet
  constructor(format) {}
  shelf(paise) {
    return `Rs ${Math.floor(paise / 100)}.${paise % 100}`;
  }

  pack(paise, pieces) {
    const total = paise * pieces;
    return `Rs ${Math.floor(total / 100)}.${String(total % 100).padStart(2, "0")}`;
  }

  each(paise, pieces) {
    const one = Math.floor(paise / pieces);
    return `Rs ${Math.floor(one / 100)}.${String(one % 100).padStart(2, "0")}`;
  }

  sale(paise, percent) {
    const left = paise - Math.floor((paise * percent) / 100);
    return `Rs ${Math.floor((left + 50) / 100)}`;
  }
}

// ---- The program around your classes. ----
class WholeRupees extends MoneyFormat {
  text(paise, parts) {
    return `${Math.ceil(paise / (100 * parts))}/-`;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let labels = new Labels(new RupeeFormat());
for (const row of rows.slice(1)) {
  const [what, first, second] = row.trim().split(" ");
  const [a, b] = [Number(first), Number(second)];
  if (what === "use") labels = new Labels(first === "rupee" ? new RupeeFormat() : new WholeRupees());
  else if (what === "shelf") out.push(labels.shelf(a));
  else if (what === "pack") out.push(labels.pack(a, b));
  else if (what === "each") out.push(labels.each(a, b));
  else out.push(labels.sale(a, b));
}

console.log(out.join("\n"));
