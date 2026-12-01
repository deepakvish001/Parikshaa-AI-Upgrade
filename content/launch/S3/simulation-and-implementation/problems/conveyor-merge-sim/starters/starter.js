// The template: read all of stdin, answers joined once.
// Times reach about 10^17, past 2^53: read them with BigInt(...), not Number(...).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function solve(d1, s1, d2, s2, out) {
  // TODO: all values are BigInt; push every finish time (belt 1, then belt 2) and the longest idle stretch
}

const n1 = Number(data[0]);
const n2 = Number(data[1]);
const nums = data.slice(2).map((v) => BigInt(v));
const d1 = [], s1 = [], d2 = [], s2 = [];
for (let i = 0; i < n1; i++) { d1.push(nums[2 * i]); s1.push(nums[2 * i + 1]); }
for (let j = 0; j < n2; j++) { d2.push(nums[2 * n1 + 2 * j]); s2.push(nums[2 * n1 + 2 * j + 1]); }
const out = [];
solve(d1, s1, d2, s2, out);
process.stdout.write(out.join("\n") + "\n");
