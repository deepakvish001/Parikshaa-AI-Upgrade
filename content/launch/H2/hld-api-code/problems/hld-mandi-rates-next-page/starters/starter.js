function page(rows, size, cursor) {
  // TODO: the ids of this page, and the cursor for the next one
  return [[], null];
}

// ---- The program around your function. ----
function main() {
  const [, first, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const size = Number(first);
  const table = new Map();
  const cursors = new Map();
  const out = [];
  for (const line of lines) {
    const [word, name, price] = line.split(" ");
    if (word === "add") table.set(Number(name), Number(price));
    else if (word === "del") table.delete(Number(name));
    else if (word === "first" || (cursors.get(name) ?? null) !== null) {
      let [ids, after] = page([...table], size, word === "first" ? null : cursors.get(name));
      after ??= null;
      if (after !== null && (typeof after !== "string" || after.length > 40)) {
        out.push("bad cursor");
        after = null;
      }
      cursors.set(name, after);
      out.push(`${name} ${ids.join(" ") || "-"} ${after === null ? "end" : "more"}`);
    }
  }

  console.log(out.join("\n"));
}

main();
