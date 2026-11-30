const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// d is an array of digit characters. Changes d into the next arrangement in dictionary
// order and returns true, or returns false (d unchanged) if d is already the largest.
function nextPerm(d) {
  let p = d.length - 2;
  while (p >= 0 && d[p] >= d[p + 1]) p--;
  if (p < 0) return false;
  let q = d.length - 1;
  while (d[q] <= d[p]) q--;
  [d[p], d[q]] = [d[q], d[p]];
  for (let i = p + 1, j = d.length - 1; i < j; i++, j--) [d[i], d[j]] = [d[j], d[i]];
  return true;
}

// The smallest number bigger than n with the same digits, or "-1". n can be up to 10^18,
// more than 2^53, so we work on the digit string and never turn it into a Number.
function nextBigger(s) {
  const d = s.split("");
  if (!nextPerm(d)) return "-1";
  return d.join("");
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) out.push(nextBigger(data[1 + q]));
process.stdout.write(out.join("\n") + "\n");
