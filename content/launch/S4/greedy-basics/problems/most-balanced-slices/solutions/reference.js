const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]);
const s = data[1];
// bal = (L steps) - (R steps) in the current piece; cut whenever it is 0.
let bal = 0, start = 0;
const sizes = [];
for (let i = 0; i < n; i++) {
  bal += s[i] === "L" ? 1 : -1;
  if (bal === 0) {
    sizes.push(i - start + 1);
    start = i + 1;
  }
}
process.stdout.write(sizes.length + "\n" + sizes.join(" ") + "\n");
