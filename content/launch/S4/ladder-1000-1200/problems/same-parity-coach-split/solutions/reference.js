const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[1 + 2 * c]);
  const k = Number(data[2 + 2 * c]);
  // All odd: 1 student in each of the first k - 1 coaches, the rest in the last.
  const leftOdd = n - (k - 1);
  if (leftOdd >= 1 && leftOdd % 2 === 1) {
    out.push("YES");
    out.push(Array(k - 1).fill("1").concat([String(leftOdd)]).join(" "));
    continue;
  }
  // All even: 2 students in each of the first k - 1 coaches, the rest in the last.
  const leftEven = n - 2 * (k - 1);
  if (leftEven >= 2 && leftEven % 2 === 0) {
    out.push("YES");
    out.push(Array(k - 1).fill("2").concat([String(leftEven)]).join(" "));
  } else {
    out.push("NO");
  }
}
process.stdout.write(out.join("\n") + "\n");
