const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function settle(prices, paid) {
  let bill = 0;
  for (const p of prices) bill += Math.floor(p * 100);
  const diff = Math.round(paid * 100) - bill;
  if (diff === 0) return "EXACT";
  return (diff > 0 ? "CHANGE " : "SHORT ") + (Math.abs(diff) / 100).toFixed(2);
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
