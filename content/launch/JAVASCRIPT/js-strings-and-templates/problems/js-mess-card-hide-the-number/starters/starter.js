const data = require("fs").readFileSync(0, "utf8").split("\n");

function maskCard(typed, k) {
// TODO: your code here
return "";
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const gap = data[i].indexOf(" ");
  out.push(maskCard(data[i].slice(gap + 1), Number(data[i].slice(0, gap))));
}
console.log(out.join("\n"));
