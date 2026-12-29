class Drive {
  has(path) {
    throw new Error("write this method in your class");
  }

  write(path, text) {
    throw new Error("write this method in your class");
  }
}

class FileSaver {
  // TODO: two options are enough; find a free name when a file must stay
  #drive;
  #options;
  constructor(
    drive, folder = "docs", replace = true, separator = "/", ending = "",
    header = "", footer = "", upper = false, backup = false, copies = 1, longest = 0,
  ) {
    this.#drive = drive;
    this.#options = { folder, replace, separator, ending, header, footer, upper, backup, copies, longest };
  }

  save(name, text) {
    const o = this.#options;
    const path = o.folder + o.separator + name + o.ending;
    if (o.longest > 0) text = text.slice(0, o.longest);
    if (o.upper) text = text.toUpperCase();
    text = o.header + text + o.footer;
    if (this.#drive.has(path) && !o.replace) return "refused";
    if (o.backup) this.#drive.write(path + ".old", text);
    for (let i = 0; i < o.copies; i++) this.#drive.write(path, text);
    return path;
  }
}

// ---- The program around your classes. ----
class MemoryDrive extends Drive {
  files = new Map();
  writes = 0;
  has(path) {
    return this.files.has(path);
  }

  write(path, text) {
    this.files.set(path, text);
    this.writes++;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const drive = new MemoryDrive();
const savers = new Map();
for (const row of rows.slice(1)) {
  const [command, a, ...rest] = row.trim().split(" ");
  if (command === "saver") {
    if (rest.length === 0) savers.set(a, new FileSaver(drive));
    else if (rest.length === 1) savers.set(a, new FileSaver(drive, rest[0]));
    else savers.set(a, new FileSaver(drive, rest[0], rest[1] === "replace"));
  } else if (command === "save") out.push(savers.get(a).save(rest[0], rest.slice(1).join(" ")));
  else if (command === "put") drive.files.set(a, rest.join(" "));
  else if (command === "delete") drive.files.delete(a);
  else if (command === "read") out.push(drive.files.get(a) ?? "-");
  else out.push(drive.writes);
}

console.log(out.join("\n"));
