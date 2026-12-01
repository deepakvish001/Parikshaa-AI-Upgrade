// Column by column from the bottom up; land is the lowest row the next pebble can reach.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const m = Number(data[1]);
const g = [];
for (let r = 0; r < n; r++) g.push(data[2 + r].split(""));
for (let c = 0; c < m; c++) {
  let land = n - 1;
  for (let r = n - 1; r >= 0; r--) {
    if (g[r][c] === "#") {
      land = r - 1;
    } else if (g[r][c] === "*") {
      g[r][c] = ".";
      g[land][c] = "*";
      land--;
    }
  }
}
const out = new Array(n);
for (let r = 0; r < n; r++) out[r] = g[r].join("");
process.stdout.write(out.join("\n") + "\n");
