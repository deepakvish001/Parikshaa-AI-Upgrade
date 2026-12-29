class Parser {
  parse(content) {
    throw new Error("write parse in your class");
  }
}

class SplitParser extends Parser {
  #separator;
  constructor(separator) {
    super();
    this.#separator = separator;
  }
  parse(content) {
    return content.split(this.#separator).filter((part) => part !== "");
  }
}

class WholeParser extends Parser {
  parse(content) {
    return [content];
  }
}

class Importer {
  #files = new Map();
  createParser(fileName) {
    const dot = fileName.lastIndexOf(".");
    const ending = dot < 0 ? "" : fileName.slice(dot + 1);
    if (ending === "csv") return new SplitParser(",");
    if (ending === "list") return new SplitParser(";");
    return this.defaultParser();
  }
  defaultParser() {
    return new WholeParser();
  }
  load(fileName, content) {
    const parts = this.createParser(fileName).parse(content);
    this.#files.set(fileName, parts);
    return parts.length;
  }
  fields(fileName) {
    return [...(this.#files.get(fileName) ?? [])];
  }
}

class OfficeImporter extends Importer {
  defaultParser() {
    return new SplitParser(";");
  }
}

// ---- The program around your classes. ----
class LengthParser extends Parser {
  parse(content) {
    return [String(content.length)];
  }
}

class AuditImporter extends Importer {
  asked = 0;
  createParser(fileName) {
    return fileName.endsWith(".log") ? new WholeParser() : super.createParser(fileName);
  }
  defaultParser() {
    this.asked++;
    return new LengthParser();
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const audit = new AuditImporter();
const importers = { plain: new Importer(), office: new OfficeImporter(), audit };
for (const row of rows.slice(1)) {
  const [name, who, file, content] = row.trim().split(" ");
  if (name === "load") out.push(importers[who].load(file, content));
  else if (name === "fields") {
    const got = importers[who].fields(file);
    out.push(got.join(" ") || "-");
    got.push("changed");
  } else out.push(audit.asked);
}
console.log(out.join("\n"));
