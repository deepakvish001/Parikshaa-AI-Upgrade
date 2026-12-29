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
  constructor(title) {
    super();
    this.title = title;
    this.rows = [];
  }

  add(label, value) {
    this.rows.push([label, value]);
  }

  drawOn(canvas) {} // TODO
  sizes() {
    return this.rows;
  }

  line() {
    return this.title + ":" + this.sizes().map(([label, size]) => `${label}=${size}`).join(",");
  }

  csv() {
    return [this.title, ...this.sizes().flat()].join(";");
  }
}

class ShareChart extends BarChart {
  sizes() {
    const total = this.rows.reduce((sum, [, value]) => sum + value, 0);
    return this.rows.map(([label, value]) => [label, total === 0 ? 0 : Math.floor((value * 100) / total)]);
  }
}

class LineFormat extends Format {
  newCanvas() {
    return null;
  }
}

class CsvFormat extends Format {
  newCanvas() {
    return null;
  }
}

class Exporter {
  charts = new Map();
  formats = new Map();
  addChart(name, chart) {
    if (this.charts.has(name)) return false;
    this.charts.set(name, chart);
    return true;
  }

  addFormat(name, format) {
    if (this.formats.has(name)) return false;
    this.formats.set(name, format);
    return true;
  }

  export(chartName, formatName) {
    const chart = this.charts.get(chartName);
    const format = this.formats.get(formatName);
    if (chart instanceof BarChart) {
      if (format instanceof LineFormat) return chart.line();
      if (format instanceof CsvFormat) return chart.csv();
    }

    return "unknown";
  }

  exportAll(chartName) {
    if (!this.charts.has(chartName)) return [];
    return [...this.formats.keys()].map((name) => this.export(chartName, name));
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
