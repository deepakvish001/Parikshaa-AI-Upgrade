const data = require("fs").readFileSync(0, "utf8").split("\n");

function captainName(name) {
  name[0] = name[0].toUpperCase();
  return name + " (c)";
}

const n = Number(data[0]);
const out = [];
for (let i = 1; i <= n; i++) {
  const name = data[i];
  out.push(`${captainName(name)} | ${name}`);
}
console.log(out.join("\n"));
