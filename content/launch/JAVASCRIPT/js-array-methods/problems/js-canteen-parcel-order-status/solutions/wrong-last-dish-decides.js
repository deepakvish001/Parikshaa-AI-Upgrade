const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s !== "").map(Number);

function orderStatus(items) {
  const done = (item) => item.have >= item.need;
  if (items.length === 0) return "empty";
  let all = false;
  items.forEach((item) => {
    all = done(item);
  });
  if (all) return "full";
  return items.some(done) ? "part" : "none";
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
