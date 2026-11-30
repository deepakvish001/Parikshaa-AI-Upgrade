const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), q = Number(data[1]);
// d[i] is how much the total raise changes from worker i - 1 to worker i. n + 2 boxes.
// Pays stay under about 10^14 in size, inside the exact range of a JavaScript number (2^53).
const d = new Array(n + 2).fill(0);
let pos = 2 + n;
for (let j = 0; j < q; j++) {
  const l = Number(data[pos]), r = Number(data[pos + 1]), x = Number(data[pos + 2]);
  pos += 3;
  d[l] += x;
  d[r + 1] -= x;
}
let best = -Infinity, who = 0, run = 0;
for (let i = 1; i <= n; i++) {
  run += d[i];
  const pay = Number(data[1 + i]) + run;
  if (pay > best) { // strictly larger: on a tie the smaller index stays
    best = pay;
    who = i;
  }
}
process.stdout.write(best + " " + who + "\n");
