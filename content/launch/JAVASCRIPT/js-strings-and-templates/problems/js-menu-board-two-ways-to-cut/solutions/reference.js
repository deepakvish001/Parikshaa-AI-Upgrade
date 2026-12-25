const data = require("fs").readFileSync(0, "utf8").split("\n");

function cutStrip(text, way, a, b) {
  return way === "back" ? text.slice(a, b) : text.substring(a, b);
}

const text = data[0];
const q = Number(data[1]);
const out = [];
for (let i = 2; i < 2 + q; i++) {
  const [way, a, b] = data[i].split(" ");
  out.push(`[${cutStrip(text, way, Number(a), Number(b))}]`);
}
console.log(out.join("\n"));
