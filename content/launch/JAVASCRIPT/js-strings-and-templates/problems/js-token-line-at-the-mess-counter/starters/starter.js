const data = require("fs").readFileSync(0, "utf8").split("\n");

function tokenLine(token, name, rotis) {
// TODO: your code here
return "";
}

const n = Number(data[0]);
const out = [];
for (let i = 1; i <= n; i++) {
  const [token, rotis, ...rest] = data[i].split(" ");
  out.push(tokenLine(Number(token), rest.join(" "), Number(rotis)));
}
console.log(out.join("\n"));
