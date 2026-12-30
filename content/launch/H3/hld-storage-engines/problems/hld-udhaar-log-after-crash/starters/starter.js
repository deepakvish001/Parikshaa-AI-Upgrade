class UdhaarBook {
  constructor(disk) {
    // TODO: read the disk, cut a torn record off, rebuild the memory
  }

  add(bill, name, amount) {
  }

  done(bill) {
  }

  owes(name) {
    return 0;
  }
}

// ---- The disk and the program around your class. ----
class Disk {
  constructor() {
    this.records = [];
    this.fresh = false;
  }

  append(record) {
    this.records.push(record);
    this.fresh = true;
  }

  read() {
    return [...this.records];
  }

  cut(count) {
    this.records = this.records.slice(0, count);
  }

  powerCut(keep) {
    if (this.fresh) this.records.push(this.records.pop().slice(0, keep));
    this.fresh = false;
  }
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const disk = new Disk();
  let book = new UdhaarBook(disk);
  const out = [];
  for (const line of lines.slice(1)) {
    const [kind, ...rest] = line.split(" ");
    if (kind === "add") book.add(Number(rest[0]), rest[1], Number(rest[2]));
    else if (kind === "done") book.done(Number(rest[0]));
    else if (kind === "owes") out.push(book.owes(rest[0]));
    else {
      disk.powerCut(Number(rest[0]));
      book = new UdhaarBook(disk);
      out.push(`restart ${disk.read().length}`);
    }
  }

  console.log(out.join("\n"));
}

main();
