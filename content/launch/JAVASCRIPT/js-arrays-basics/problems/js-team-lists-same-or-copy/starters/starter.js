function runCommand(shelf, parts) {
// TODO: your code here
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
