const lines = require("fs").readFileSync(0, "utf8").split("\n");

function toPaise(text) {
  // TODO: your code here
  return null;
}

const n = Number(lines[0]);
const out = [];
let total = 0n;
for (let i = 1; i <= n; i++) {
  const paise = toPaise((lines[i] || "").split("_").join(" "));
  if (paise === null) out.push("INVALID");
  else {
    total += paise;
    out.push(String(paise));
  }
}
out.push("TOTAL " + total);
console.log(out.join("\n"));
