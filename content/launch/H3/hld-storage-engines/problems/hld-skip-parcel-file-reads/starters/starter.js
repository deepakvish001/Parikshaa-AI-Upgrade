class ParcelFilter {
  constructor(places, hashes) {
    // TODO: the marks, all off
  }

  add(parcel) {
  }

  maybe(parcel) {
    return true;
  }

  marked() {
    return 0;
  }

  rebuild(parcels) {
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
