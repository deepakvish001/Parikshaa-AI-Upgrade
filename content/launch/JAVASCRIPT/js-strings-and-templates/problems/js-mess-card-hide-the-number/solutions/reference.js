const data = require("fs").readFileSync(0, "utf8").split("\n");

function maskCard(typed, k) {
  const code = typed.split(" ").join("").split("-").join("");
  const hidden = Math.max(0, code.length - k);
  const masked = "*".repeat(hidden) + code.slice(hidden);
  const groups = [];
  for (let i = 0; i < masked.length; i += 4) groups.push(masked.slice(i, i + 4));
  return groups.join("-");
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const gap = data[i].indexOf(" ");
  out.push(maskCard(data[i].slice(gap + 1), Number(data[i].slice(0, gap))));
}
console.log(out.join("\n"));
