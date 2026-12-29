class SeatingChart {
  #rows;
  #places;
  #spots = new Map();
  #taken = new Map();
  constructor(rows, places) {
    this.#rows = rows;
    this.#places = places;
  }
  seat(name, row, place) {
    if (row > this.#rows || place > this.#places) return "outside";
    if (!this.#taken.has(row)) this.#taken.set(row, new Map());
    const people = this.#taken.get(row);
    if (people.has(place) && people.get(place) !== name) return "taken";
    this.leave(name);
    this.#spots.set(name, { row, place });
    people.set(place, name);
    return "ok";
  }
  placeOf(name) {
    const spot = this.#spots.get(name);
    return spot ? `${spot.row}-${spot.place}` : "none";
  }
  leave(name) {
    const spot = this.#spots.get(name);
    if (!spot) return false;
    this.#spots.delete(name);
    this.#taken.get(spot.row).delete(spot.place);
    return true;
  }
  row(row) {
    const people = [...(this.#taken.get(row) ?? [])];
    return people.sort((a, b) => a[0] - b[0]).map(([, name]) => name);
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
