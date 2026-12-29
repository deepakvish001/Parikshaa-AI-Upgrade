class MoneyFormat {
  text(paise, parts) {
    throw new Error("write text in your class");
  }
}

class RupeeFormat extends MoneyFormat {
  text(paise, parts) {
    const whole = Math.floor((2 * paise + parts) / (2 * parts));
    return `Rs ${Math.floor(whole / 100)}.${String(whole % 100).padStart(2, "0")}`;
  }
}

class Labels {
  #format;
  constructor(format) {
    this.#format = format;
  }
  shelf(paise) {
    return this.#format.text(paise, 1);
  }
  pack(paise, pieces) {
    return this.#format.text(paise * pieces, 1);
  }
  each(paise, pieces) {
    return this.#format.text(paise, pieces);
  }
  sale(paise, percent) {
    return this.#format.text(paise * (100 - percent), 100);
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
