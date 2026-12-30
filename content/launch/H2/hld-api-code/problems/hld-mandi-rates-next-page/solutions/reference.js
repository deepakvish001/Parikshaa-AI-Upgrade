/** Below 0 when the first row stands before the second: the higher price first, then the smaller id. */
const compare = ([id1, price1], [id2, price2]) => price2 - price1 || id1 - id2;

function page(rows, size, cursor) {
  let order = [...rows];
  if (cursor !== null) {
    const [price, id] = cursor.split(":").map(Number);
    order = rows.filter((row) => compare(row, [id, price]) > 0);
  }
  order.sort(compare);
  const shown = order.slice(0, size);
  const ids = shown.map(([id]) => id);
  if (order.length <= size) return [ids, null];
  const [id, price] = shown.at(-1);
  return [ids, `${price}:${id}`];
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
