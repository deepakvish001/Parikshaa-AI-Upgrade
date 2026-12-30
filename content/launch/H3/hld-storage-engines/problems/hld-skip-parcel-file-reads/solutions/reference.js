class ParcelFilter {
  constructor(places, hashes) {
    this.hashes = hashes;
    this.marks = new Uint8Array(places);
  }

  add(parcel) {
    for (const hash of this.hashes) this.marks[hash(parcel)] = 1;
  }

  maybe(parcel) {
    return this.hashes.every((hash) => this.marks[hash(parcel)] === 1);
  }

  marked() {
    let on = 0;
    for (const mark of this.marks) on += mark;
    return on;
  }

  rebuild(parcels) {
    this.marks.fill(0);
    for (const parcel of parcels) this.add(parcel);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [places, k] = lines[1].split(" ").map(Number);
  const hashes = lines.slice(2, 2 + k).map((line) => {
    const [a, b] = line.split(" ").map(Number);
    return (parcel) => (a * parcel + b) % places;
  });
  const guard = new ParcelFilter(places, hashes);
  const file = new Set();
  const out = [];
  for (const line of lines.slice(2 + k)) {
    const [kind, word] = line.split(" ");
    const parcel = Number(word);
    if (kind === "clean") guard.rebuild([...file].sort((x, y) => x - y));
    else if (kind === "marked") out.push(guard.marked());
    else if (kind === "add") {
      file.add(parcel);
      guard.add(parcel);
    } else if (kind === "gone") file.delete(parcel);
    else if (guard.maybe(parcel)) out.push(file.has(parcel) ? "found" : "wasted read");
    else out.push(file.has(parcel) ? "lost" : "no read");
  }
  console.log(out.join("\n"));
}

main();
