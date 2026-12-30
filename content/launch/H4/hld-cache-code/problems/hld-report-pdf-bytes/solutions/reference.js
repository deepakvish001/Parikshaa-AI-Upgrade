class PdfShelf {
  constructor(budget) {
    this.budget = budget;
    this.bytes = 0;
    this.kept = new Map(); // name: { size, copy }, the oldest use first
  }

  get(name) {
    const pdf = this.kept.get(name);
    if (pdf === undefined) return null;
    this.kept.delete(name);
    this.kept.set(name, pdf);
    return pdf.copy;
  }

  put(name, size, copy) {
    if (this.kept.has(name)) this.remove(name);
    if (size > this.budget) return [];
    const evicted = [];
    while (this.bytes + size > this.budget) {
      const oldest = this.kept.keys().next().value;
      this.remove(oldest);
      evicted.push(oldest);
    }
    this.kept.set(name, { size, copy });
    this.bytes += size;
    return evicted;
  }

  /** The only way out, so the sum of bytes always fits what is there. */
  remove(name) {
    this.bytes -= this.kept.get(name).size;
    this.kept.delete(name);
  }

  used() {
    return this.bytes;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const shelf = new PdfShelf(Number(lines[1]));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, name, size, copy] = line.split(" ");
    if (kind === "put") out.push(`evicted ${shelf.put(name, Number(size), copy).join(" ") || "nobody"}`);
    else if (kind === "get") out.push(shelf.get(name) ?? "miss");
    else out.push(shelf.used());
  }
  console.log(out.join("\n"));
}

main();
