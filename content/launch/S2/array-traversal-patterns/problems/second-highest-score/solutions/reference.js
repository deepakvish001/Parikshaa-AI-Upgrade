const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One walk, two variables: first = the largest so far,
// second = the largest value STRICTLY smaller than first.
// Returns null when there is no second highest score.
function secondHighest(a) {
  let first = -Infinity;
  let second = -Infinity;
  for (let i = 0; i < a.length; i++) {
    const x = a[i];
    if (x > first) {
      second = first;
      first = x;
    } else if (x < first && x > second) {
      second = x;
    }
  }
  if (second === -Infinity) return null;
  return second;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[pos++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  const answer = secondHighest(a);
  out.push(answer === null ? "NONE" : String(answer));
}
process.stdout.write(out.join("\n") + "\n");
