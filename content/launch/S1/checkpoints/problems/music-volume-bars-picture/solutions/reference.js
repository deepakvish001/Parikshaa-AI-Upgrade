const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
for (let i = 1; i <= n; i++) {
  const h = Number(data[i]);
  console.log(h > 0 ? "#".repeat(h) : "-");
}
