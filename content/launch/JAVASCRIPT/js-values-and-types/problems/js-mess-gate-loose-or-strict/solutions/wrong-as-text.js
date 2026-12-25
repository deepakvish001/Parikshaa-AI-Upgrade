function compare(saved, given) {
  if (saved === given) return "same";
  if (String(saved) === String(given)) return "loose";
  return "different";
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const read = (text) => (text.trim() === "undefined" ? undefined : JSON.parse(text));
const out = [];
for (let i = 0; i < q; i++) {
  out.push(compare(read(lines[1 + 2 * i]), read(lines[2 + 2 * i])));
}
console.log(out.join("\n"));
