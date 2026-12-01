const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const w = Number(data[0]), q = Number(data[1]);
const out = [];
for (let k = 0; k < q; k++) {
  const x = Number(data[2 + k]);
  // TODO: run the machine from x until it shows a number for the second time;
  // print the number of steps and the length of the loop
  out.push("0 0");
}
process.stdout.write(out.join("\n") + "\n");
