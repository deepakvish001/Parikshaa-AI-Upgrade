const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const a = data[1 + 2 * k], b = data[2 + 2 * k];   // Ravi's keys, Meena's keys
  let i = a.length - 1, j = b.length - 1;   // walk both logs from the back
  let equal = true;
  while (true) {
    let skipA = 0;
    while (i >= 0) {
      if (a[i] === "#") skipA++;
      else if (skipA > 0) skipA--;
      else break;
      i--;
    }
    let skipB = 0;
    while (j >= 0) {
      if (b[j] === "#") skipB++;
      else if (skipB > 0) skipB--;
      else break;
      j--;
    }
    if (i < 0 || j < 0) {
      equal = i < 0 && j < 0;
      break;
    }
    if (a[i] !== b[j]) {
      equal = false;
      break;
    }
    i--;
    j--;
  }
  out.push(equal ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
