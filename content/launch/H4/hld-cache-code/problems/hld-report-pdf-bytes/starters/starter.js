class PdfShelf {
  constructor(budget) {
    // TODO: the budget, the PDFs, and the bytes in use
  }

  get(name) {
    return null;
  }

  put(name, size, copy) {
    return [];
  }

  used() {
    return 0;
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
