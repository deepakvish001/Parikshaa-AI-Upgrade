class Drive {
  has(path) {
    throw new Error("write this method in your class");
  }
  write(path, text) {
    throw new Error("write this method in your class");
  }
}

class FileSaver {
  #drive;
  #folder;
  #replace;
  constructor(drive, folder = "docs", replace = true) {
    this.#drive = drive;
    this.#folder = folder;
    this.#replace = replace;
  }
  save(name, text) {
    const first = `${this.#folder}/${name}`;
    let path = first;
    for (let number = 2; !this.#replace && this.#drive.has(path); number++) path = `${first}-${number}`;
    this.#drive.write(path, text);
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
