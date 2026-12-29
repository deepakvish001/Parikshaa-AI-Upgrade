class Matrix {
  #cells;
  constructor(rows, cols, empty) {
    this.#cells = Array.from({ length: rows }, () => new Array(cols).fill(empty));
  }

  rows() {
    return this.#cells.length;
  }

  cols() {
    return this.#cells[0].length;
  }

  get(r, c) {
    return this.#cells[r][c];
  }

  set(r, c, value) {
    this.#cells[r][c] = value;
  }

  fill(value) {
    for (const row of this.#cells) row.fill(value);
  }

  swapRows(a, b) {
    [this.#cells[a], this.#cells[b]] = [this.#cells[b], this.#cells[a]];
  }

  transposed() {
    const turned = new Matrix(this.cols(), this.rows(), null);
    this.#cells.forEach((row, r) => row.forEach((value, c) => turned.set(c, r, value)));
    return turned;
  }
}

class SeatingChart {
  // TODO: one seat for each person, and halls of a million rows
  #seats;
  constructor(rows, places) {
    this.#seats = new Matrix(rows, places, "");
  }

  seat(name, row, place) {
    if (row > this.#seats.rows() || place > this.#seats.cols()) return "outside";
    const there = this.#seats.get(row - 1, place - 1);
    if (there !== "" && there !== name) return "taken";
    this.#seats.set(row - 1, place - 1, name);
    return "ok";
  }

  placeOf(name) {
    for (let r = 0; r < this.#seats.rows(); r++) {
      for (let c = 0; c < this.#seats.cols(); c++) {
        if (this.#seats.get(r, c) === name) return `${r + 1}-${c + 1}`;
      }
    }

    return "none";
  }

  leave(name) {
    for (let r = 0; r < this.#seats.rows(); r++) {
      for (let c = 0; c < this.#seats.cols(); c++) {
        if (this.#seats.get(r, c) === name) {
          this.#seats.set(r, c, "");
          return true;
        }
      }
    }

    return false;
  }

  row(row) {
    const names = [];
    if (row > this.#seats.rows()) return names;
    for (let c = 0; c < this.#seats.cols(); c++) {
      if (this.#seats.get(row - 1, c) !== "") names.push(this.#seats.get(row - 1, c));
    }

    return names;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const halls = new Map();
for (const line of rows.slice(1)) {
  const [command, id, ...a] = line.trim().split(" ");
  const hall = halls.get(id);
  if (command === "hall") halls.set(id, new SeatingChart(Number(a[0]), Number(a[1])));
  else if (command === "seat") out.push(hall.seat(a[0], Number(a[1]), Number(a[2])));
  else if (command === "where") out.push(hall.placeOf(a[0]));
  else if (command === "leave") out.push(hall.leave(a[0]) ? "yes" : "no");
  else {
    const names = hall.row(Number(a[0]));
    out.push(names.join(" ") || "-");
    names.length = 0;
  }
}

console.log(out.join("\n"));
