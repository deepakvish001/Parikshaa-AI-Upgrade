class UdhaarBook {
  constructor(disk) {
    this.disk = disk;
    this.total = new Map();
    this.waiting = new Map();
    let good = 0;
    for (const record of disk.read()) {
      const text = this.textOf(record);
      if (text === null) break;
      this.play(text);
      good += 1;
    }
    disk.cut(good);
  }

  /** The text of a whole record, null for a torn one. */
  textOf(record) {
    const [length, text] = record.split(":");
    return text !== undefined && text.length === Number(length) ? text : null;
  }

  play(text) {
    const [kind, bill, name, amount] = text.split(" ");
    if (kind === "add") {
      if (!this.waiting.has(bill)) this.waiting.set(bill, []);
      this.waiting.get(bill).push([name, Number(amount)]);
      return;
    }
    for (const [who, sum] of this.waiting.get(bill) ?? []) this.total.set(who, this.owes(who) + sum);
    this.waiting.delete(bill);
  }

  write(text) {
    this.disk.append(`${text.length}:${text}`);
    this.play(text);
  }

  add(bill, name, amount) {
    this.write(`add ${bill} ${name} ${amount}`);
  }

  done(bill) {
    this.write(`done ${bill}`);
  }

  owes(name) {
    return this.total.get(name) ?? 0;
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
