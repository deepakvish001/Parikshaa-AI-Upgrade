class Document {
  addSection(name, under) {
    return false; // TODO
  }

  addParagraph(name, under) {
    return false;
  }

  move(name, under, place) {
    return false;
  }

  remove(name) {
    return false;
  }

  numberOf(name) {
    return "";
  }

  outline() {
    return [];
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const docs = new Map([["main", new Document()]]);
let doc = docs.get("main");
const yes = (done) => (done ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  if (name === "open") {
    if (!docs.has(a)) docs.set(a, new Document());
    doc = docs.get(a);
  } else if (name === "number") out.push(doc.numberOf(a) || "none");
  else if (name === "outline") out.push(doc.outline().join(" ") || "-");
  else if (name === "section") out.push(yes(doc.addSection(a, b)));
  else if (name === "para") out.push(yes(doc.addParagraph(a, b)));
  else if (name === "move") out.push(yes(doc.move(a, b, Number(c))));
  else out.push(yes(doc.remove(a)));
}

console.log(out.join("\n"));
