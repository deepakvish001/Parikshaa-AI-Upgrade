class SeatFinder {
  #rows;
  constructor(lengths) {
    this.#rows = lengths.map((n) => new Array(n).fill(true));
  }

  seat(size) {
    for (let r = 0; r < this.#rows.length; r++) {
      const row = this.#rows[r];
      const n = row.length;
      if (size === 1) {
        for (let s = 0; s < n; s++) {
          if (row[s]) {
            row[s] = false;
            return [r + 1, s + 1, s + 1];
          }
        }
      } else if (size === 2) {
        for (let s = 0; s < n - 1; s++) {
          if (row[s] && row[s + 1]) {
            row[s] = row[s + 1] = false;
            return [r + 1, s + 1, s + 2];
          }
        }
      } else if (size === 3) {
        for (let s = 1; s < n - 1; s++) {
          if (row[s - 1] && row[s] && row[s + 1]) {
            row[s - 1] = row[s] = row[s + 1] = false;
            return [r + 1, s, s + 2];
          }
        }
      } else if (size === 4) {
        for (let s = 0; s < n - 3; s++) {
          if (row[s] && row[s + 1] && row[s + 2] && row[s + 3]) {
            row[s] = row[s + 1] = row[s + 2] = row[s + 3] = false;
            return [r + 1, s + 1, s + 4];
          }
        }
      } else if (size === n) {
        if (row.every((free) => free)) {
          row.fill(false);
          return [r + 1, 1, n];
        }
      }
    }

    return []; // TODO
  }

  giveBack(row, seat) {
    if (row > this.#rows.length || seat > this.#rows[row - 1].length || this.#rows[row - 1][seat - 1]) return false;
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
