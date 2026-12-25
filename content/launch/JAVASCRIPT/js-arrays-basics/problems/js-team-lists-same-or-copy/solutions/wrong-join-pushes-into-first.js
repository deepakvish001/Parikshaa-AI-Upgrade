function runCommand(shelf, parts) {
  const [op, x, y, z, k] = parts;
  if (op === "same") shelf.set(x, shelf.get(y));
  else if (op === "copy") shelf.set(x, [...shelf.get(y)]);
  else if (op === "add") shelf.get(x).push(y);
  else if (op === "cut") shelf.set(x, shelf.get(y).splice(Number(z), Number(k)));
  else {
    const list = shelf.get(y);
    list.push(...shelf.get(z));
    shelf.set(x, list);
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.trim());
const names = ["a", "b", "c", "d", "e"];
const shelf = new Map(names.map((name, i) => [name, lines[i].split(" ").slice(1)]));
const q = Number(lines[5]);
const out = [];
for (let i = 0; i < q; i++) {
  const parts = lines[6 + i].split(" ");
  runCommand(shelf, parts);
  out.push(shelf.get(parts[1]).length);
}
for (const name of names) {
  const list = shelf.get(name);
  const first = names.find((n) => shelf.get(n) === list);
  out.push([name, first, list.length, ...list].join(" "));
}
console.log(out.join("\n"));
