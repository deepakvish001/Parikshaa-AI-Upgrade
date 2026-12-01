const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// Sums are at most 4 * 10^9 in size, far below 2^53, so Numbers are exact keys.
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const first = new Map();   // sum -> first pair, packed as k * n + l
let answer = "NO";
outer: for (let j = 0; j < n; j++) {
  for (let i = 0; i < j; i++) {
    const s = a[i] + a[j];
    const got = first.get(s);
    if (got === undefined) {
      first.set(s, i * n + j);
      continue;
    }
    const k = Math.floor(got / n), l = got % n;
    if (k !== i && k !== j && l !== i && l !== j) {
      answer = `YES\n${k + 1} ${l + 1} ${i + 1} ${j + 1}`;
      break outer;
    }
  }
}
process.stdout.write(answer + "\n");
