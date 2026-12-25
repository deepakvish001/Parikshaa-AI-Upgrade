const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const CAP = 2e15;

// Numbers with digit d here: the lower digits send up a carry c, and the front part accepts the next carry.
function block(p, d, ok, below) {
  let found = 0;
  for (let c = 0; c < p; c++) {
    const y = p * d + c;
    if (y % 10 !== d && ok[Math.floor(y / 10)]) found = Math.min(CAP, found + below[c]);
  }
  return found;
}

// Return the code as a string, or "-1".
function kthCode(p, q) {
  if (p % 10 === 1) return "-1";
  let ok = new Array(p).fill(true);
  const counts = [new Array(p).fill(0)];
  counts[0][0] = 1;
  while (true) {
    const below = counts[counts.length - 1];
    let total = 0;
    for (let d = 1; d < 10; d++) total = Math.min(CAP, total + block(p, d, ok, below));
    if (q <= total) break;
    q -= total;
    const longer = new Array(p).fill(0);
    for (let c = 0; c < p; c++) {
      if (below[c] === 0) continue;
      for (let d = 0; d < 10; d++) {
        const y = p * d + c, up = Math.floor(y / 10);
        if (y % 10 !== d) longer[up] = Math.min(CAP, longer[up] + below[c]);
      }
    }
    counts.push(longer);
  }
  let code = "";
  for (let at = counts.length - 1; at >= 0; at--) {
    let d = code === "" ? 1 : 0;
    while (true) {
      const here = block(p, d, ok, counts[at]);
      if (q <= here) break;
      q -= here;
      d++;
    }
    code += d;
    const before = ok, chosen = d;
    ok = before.map((_, c) => {
      const y = p * chosen + c;
      return y % 10 !== chosen && before[Math.floor(y / 10)];
    });
  }
  return code;
}

console.log(kthCode(data[0], data[1]));
