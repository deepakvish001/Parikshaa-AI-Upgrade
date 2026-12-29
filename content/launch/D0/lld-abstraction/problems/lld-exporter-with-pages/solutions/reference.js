class Row {
  constructor(name, amount) {
    this.name = name;
    this.amount = amount;
  }
}

class Exporter {
  #perPage;
  constructor(perPage) {
    this.#perPage = perPage;
  }
  header(page) {
    throw new Error("write header in your class");
  }
  row(number, name, amount) {
    throw new Error("write row in your class");
  }
  footer(count, sum) {
    throw new Error("write footer in your class");
  }
  keeps(name, amount) {
    return true;
  }
  exportRows(rows) {
    const kept = rows.filter((r) => this.keeps(r.name, r.amount));
    const lines = [];
    for (let start = 0; start === 0 || start < kept.length; start += this.#perPage) {
      const part = kept.slice(start, start + this.#perPage);
      lines.push(this.header(start / this.#perPage + 1));
      part.forEach((r, i) => lines.push(this.row(start + i + 1, r.name, r.amount)));
      lines.push(this.footer(part.length, part.reduce((sum, r) => sum + r.amount, 0)));
    }
    return lines;
  }
}

class CsvExporter extends Exporter {
  header(page) {
    return "name,amount";
  }
  row(number, name, amount) {
    return `${name},${amount}`;
  }
  footer(count, sum) {
    return `#${count},${sum}`;
  }
}

class TextExporter extends Exporter {
  #least;
  constructor(perPage, least) {
    super(perPage);
    this.#least = least;
  }
  header(page) {
    return `Page ${page}`;
  }
  row(number, name, amount) {
    return `${number}. ${name} ${amount}`;
  }
  footer(count, sum) {
    return `${count} rows, ${sum} rupees`;
  }
  keeps(name, amount) {
    return amount >= this.#least;
  }
}

// ---- The program around your classes. ----
class TagExporter extends Exporter {
  header(page) {
    return `[h ${page}]`;
  }
  row(number, name, amount) {
    return `[r ${number} ${name} ${amount}]`;
  }
  footer(count, sum) {
    return `[f ${count} ${sum}]`;
  }
  keeps(name, amount) {
    return amount % 2 === 0;
  }
}

const commands = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const rows = [];
let exporter = new CsvExporter(3);
for (const command of commands.slice(1)) {
  const [name, ...a] = command.trim().split(" ");
  if (name === "row") rows.push(new Row(a[0], Number(a[1])));
  else if (name === "clear") rows.length = 0;
  else if (name === "csv") exporter = new CsvExporter(Number(a[0]));
  else if (name === "text") exporter = new TextExporter(Number(a[0]), Number(a[1]));
  else if (name === "tags") exporter = new TagExporter(Number(a[0]));
  else out.push(...exporter.exportRows(rows));
}
console.log(out.join("\n"));
