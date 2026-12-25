const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// line has only 'N' and 'T'. Return "Neem" or "Teak".
function lastWing(line) {
  const n = line.length;
  const neem = [];
  const teak = [];
  for (let i = 0; i < n; i++) (line[i] === "N" ? neem : teak).push(i);
  let a = 0;
  let b = 0;
  while (a < neem.length && b < teak.length) {
    const x = neem[a++];
    const y = teak[b++];
    if (x < y) neem.push(x + n);
    else teak.push(y + n);
  }
  return a < neem.length ? "Neem" : "Teak";
}

console.log(lastWing(data[0]));
