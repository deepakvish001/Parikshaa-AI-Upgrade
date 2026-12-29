class Canvas {
  title(text) {
    throw new Error("write title in your class");
  }
  mark(label, size) {
    throw new Error("write mark in your class");
  }
  finish() {
    throw new Error("write finish in your class");
  }
}

class Chart {
  add(label, value) {
    throw new Error("write add in your class");
  }
  drawOn(canvas) {
    throw new Error("write drawOn in your class");
  }
}

class Format {
  newCanvas() {
    throw new Error("write newCanvas in your class");
  }
}

class BarChart extends Chart {
  #title;
  #rows = [];
  constructor(title) {
    super();
    this.#title = title;
  }
  add(label, value) {
    this.#rows.push([label, value]);
  }
  drawOn(canvas) {
    canvas.title(this.#title);
    for (const [label, value] of this.#rows) canvas.mark(label, value);
  }
}

class ShareChart extends Chart {
  #title;
  #rows = [];
  constructor(title) {
    super();
    this.#title = title;
  }
  add(label, value) {
    this.#rows.push([label, value]);
  }
  drawOn(canvas) {
    const total = this.#rows.reduce((sum, [, value]) => sum + value, 0);
    canvas.title(this.#title);
    for (const [label, value] of this.#rows) {
      canvas.mark(label, total === 0 ? 0 : Math.floor((value * 100) / total));
    }
  }
}

class LineCanvas extends Canvas {
  #title = "";
  #marks = [];
  title(text) {
    this.#title = text;
  }
  mark(label, size) {
    this.#marks.push(`${label}=${size}`);
  }
  finish() {
    return `${this.#title}:${this.#marks.join(",")}`;
  }
}

class CsvCanvas extends Canvas {
  #cells = [];
  title(text) {
    this.#cells.push(text);
  }
  mark(label, size) {
    this.#cells.push(label, size);
  }
  finish() {
    return this.#cells.join(";");
  }
}

class LineFormat extends Format {
  newCanvas() {
    return new LineCanvas();
  }
}

class CsvFormat extends Format {
  newCanvas() {
    return new CsvCanvas();
  }
}

class Exporter {
  #charts = new Map();
  #formats = new Map(); // in the order of adding
  addChart(name, chart) {
    return this.#addNew(this.#charts, name, chart);
  }
  addFormat(name, format) {
    return this.#addNew(this.#formats, name, format);
  }
  export(chartName, formatName) {
    const chart = this.#charts.get(chartName);
    const format = this.#formats.get(formatName);
    if (!chart || !format) return "unknown";
    const canvas = format.newCanvas();
    chart.drawOn(canvas);
    return canvas.finish();
  }
  exportAll(chartName) {
    if (!this.#charts.has(chartName)) return [];
    return [...this.#formats.keys()].map((name) => this.export(chartName, name));
  }
  #addNew(map, name, value) {
    if (map.has(name)) return false;
    map.set(name, value);
    return true;
  }
}

// ---- The program around your classes. ----
class RunningChart extends Chart {
  constructor(title) {
    super();
    this.name = title;
    this.list = [];
  }
  add(label, value) {
    this.list.push([label, value]);
  }
  drawOn(canvas) {
    canvas.title(this.name);
    let sum = 0;
    for (const [label, value] of this.list) canvas.mark(label, (sum += value));
  }
}

class TagFormat extends Format {
  newCanvas() {
    let all = "";
    return {
      title: (text) => (all += `<${text}>`),
      mark: (label, size) => (all += `[${label}|${size}]`),
      finish: () => all,
    };
  }
}

class PeakFormat extends Format {
  newCanvas() {
    let head = "";
    let best = "";
    let most = -1;
    return {
      title: (text) => (head = text),
      mark: (label, size) => {
        if (size > most) [best, most] = [label, size];
      },
      finish: () => `${head}^${best}`,
    };
  }
}

const chartKinds = { bar: BarChart, share: ShareChart, running: RunningChart };
const formatKinds = { line: LineFormat, csv: CsvFormat, tag: TagFormat, peak: PeakFormat };
const input = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const exporter = new Exporter();
const made = new Map();
for (const text of input.slice(1)) {
  const [command, name, a, b] = text.trim().split(" ");
  if (chartKinds[command]) {
    const chart = new chartKinds[command](a);
    if (!made.has(name)) made.set(name, chart);
    out.push(exporter.addChart(name, chart) ? "yes" : "no");
  } else if (formatKinds[command]) out.push(exporter.addFormat(name, new formatKinds[command]()) ? "yes" : "no");
  else if (command === "row") made.get(name).add(a, Number(b));
  else if (command === "export") out.push(exporter.export(name, a));
  else out.push(exporter.exportAll(name).join(" ") || "-");
}
console.log(out.join("\n"));
