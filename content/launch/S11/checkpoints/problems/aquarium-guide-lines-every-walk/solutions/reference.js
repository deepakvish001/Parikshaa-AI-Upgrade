const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function guideLines(tanks) {
  const n = tanks.length;
  let total = 0;
  let lastPos = 0;
  let lastKind = "";
  for (let i = 1; i <= n; i++) {
    const kind = tanks[i - 1];
    if (kind === ".") continue;
    const starts = kind === lastKind ? i - lastPos : i;
    total += starts * (n - i + 1);
    lastPos = i;
    lastKind = kind;
  }
  return total;
}

console.log(String(guideLines(data[1])));
