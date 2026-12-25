const data = require("fs").readFileSync(0, "utf8").split("\n");

function captainName(name) {
// TODO: your code here
return name;
}

const n = Number(data[0]);
const out = [];
for (let i = 1; i <= n; i++) {
  const name = data[i];
  out.push(`${captainName(name)} | ${name}`);
}
console.log(out.join("\n"));
