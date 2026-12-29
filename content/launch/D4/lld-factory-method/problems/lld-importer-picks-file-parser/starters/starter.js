class Parser {
  parse(content) {
    throw new Error("write parse in your class");
  }
}

class SplitParser extends Parser {
  constructor(separator) {
    super(); // TODO
  }

  parse(content) {
    return [];
  }
}

class WholeParser extends Parser {
  parse(content) {
    return [];
  }
}

class Importer {
  createParser(fileName) {
    return null;
  }

  defaultParser() {
    return null;
  }

  load(fileName, content) {
    return 0;
  }

  fields(fileName) {
    return [];
  }
}

class OfficeImporter extends Importer {}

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
