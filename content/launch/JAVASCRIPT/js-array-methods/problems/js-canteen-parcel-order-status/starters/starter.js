const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s !== "").map(Number);

function orderStatus(items) {
  // TODO: your code here
  return "";
}

let at = 1;
const out = [];
for (let order = 0; order < data[0]; order++) {
  const k = data[at++];
  const items = [];
  for (let i = 0; i < k; i++) items.push({ need: data[at++], have: data[at++] });
  out.push(orderStatus(items));
}
console.log(out.join("\n"));
