class SeatFinder {
  #rows;
  constructor(lengths) {
    this.#rows = lengths.map((length) => new Array(length).fill(true));
  }
  seat(size) {
    for (const [r, row] of this.#rows.entries()) {
      let freeRun = 0;
      for (let s = 0; s < row.length; s++) {
        freeRun = row[s] ? freeRun + 1 : 0;
        if (freeRun === size) {
          const first = s - size + 1;
          row.fill(false, first, s + 1);
          return [r + 1, first + 1, s + 1];
        }
      }
    }
    return [];
  }
  giveBack(row, seat) {
    if (row > this.#rows.length || seat > this.#rows[row - 1].length) return false;
    if (this.#rows[row - 1][seat - 1]) return false;
    this.#rows[row - 1][seat - 1] = true;
    return true;
  }
  freeSeats() {
    return this.#rows.map((row) => row.filter((free) => free).length);
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let finder = null;
for (const line of rows.slice(1)) {
  const [command, ...rest] = line.trim().split(" ");
  const a = rest.map(Number);
  if (command === "hall") {
    const lengths = a.slice(1);
    finder = new SeatFinder(lengths);
    lengths.fill(0);
  } else if (command === "back") {
    out.push(finder.giveBack(a[0], a[1]) ? "freed" : "refused");
  } else {
    const answer = command === "seat" ? finder.seat(a[0]) : finder.freeSeats();
    out.push(answer.join(" ") || "-");
    answer.fill(0);
  }
}
console.log(out.join("\n"));
