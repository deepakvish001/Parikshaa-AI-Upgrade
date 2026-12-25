const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function settle(prices, paid) {
  // TODO: your code here
  return "";
}

let at = 0;
const out = [];
const t = Number(data[at++]);
for (let c = 0; c < t; c++) {
  const n = Number(data[at++]);
  const paid = Number(data[at++]);
  out.push(settle(data.slice(at, at + n).map(Number), paid));
  at += n;
}
console.log(out.join("\n"));
