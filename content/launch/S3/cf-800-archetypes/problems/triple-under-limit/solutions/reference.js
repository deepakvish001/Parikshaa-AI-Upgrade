// Every triple a <= b <= c <= n; with c the longest side, a*a + b*b >= c*c is the rule.
const n = Number(require("fs").readFileSync(0, "utf8").trim().split(/\s+/)[0]);
let count = 0;
for (let c = 1; c <= n; c++)
  for (let b = 1; b <= c; b++)
    for (let a = 1; a <= b; a++)
      if (a * a + b * b >= c * c) count++;
process.stdout.write(count + "\n");
