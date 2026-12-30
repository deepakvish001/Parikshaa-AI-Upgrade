class Booths {
  constructor() {
    this.row = [];
    this.turn = 0;
  }

  open(name) {
    if (!this.row.includes(name)) this.row.push(name);
  }

  close(name) {
    const place = this.row.indexOf(name);
    if (place < 0) return;
    this.row.splice(place, 1);
    if (place < this.turn) this.turn -= 1;
    if (this.turn === this.row.length) this.turn = 0;
  }

  send() {
    if (this.row.length === 0) return null;
    const name = this.row[this.turn];
    this.turn = (this.turn + 1) % this.row.length;
    return name;
  }
}

// ---- The program around your class. ----
function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const booths = new Booths();
  const out = [];
  for (const line of lines) {
    const [word, name] = line.split(" ");
    if (word === "open") booths.open(name);
    else if (word === "close") booths.close(name);
    else out.push(booths.send() ?? "wait");
  }
  console.log(out.join("\n"));
}

main();
