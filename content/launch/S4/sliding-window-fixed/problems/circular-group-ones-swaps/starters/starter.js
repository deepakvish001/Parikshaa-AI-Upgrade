const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];   // s[i] === "1" when chair i + 1 has a cousin
// TODO: the fewest swaps that seat all the cousins in 1 block (it may wrap past chair n)
const ans = 0;
process.stdout.write(String(ans) + "\n");
