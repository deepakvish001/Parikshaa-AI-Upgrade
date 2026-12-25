const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the box numbers from the front of the line, or null if there is no answer.
function swapGifts(n, m, k) {
  if ((k - m) % 2 !== 0 || k < m || k > m * (2 * n - 2 * m - 1)) return null;
  let total = (k + m) / 2;
  const cross = n === 2 * m && (total - m) % 2 !== 0;
  if (cross) total++;
  const line = new Array(n).fill(".");
  if (total >= m * m) {
    for (let i = 0; i < m; i++) line[i] = "(";
    let extra = total - m * m;
    for (let i = m - 1; i >= 0; i--) {
      const shift = Math.min(extra, n - 2 * m);
      extra -= shift;
      line[m + i + shift] = ")";
    }
  } else {
    const dot = (total - m) % 2 !== 0 ? 1 : 0;
    total -= dot;
    const word = new Array(2 * m).fill(")");
    let extra = (m * (2 * m + 1) - total) / 2 - (m * (m + 1)) / 2;
    for (let i = m; i >= 1; i--) {
      const shift = Math.min(extra, i - 1);
      extra -= shift;
      word[i + shift - 1] = "(";
    }
    for (let i = 0; i < 2 * m; i++) line[i === 0 ? 0 : i + dot] = word[i];
  }
  const partner = new Array(n);
  const stack = [];
  for (let i = 0; i < n; i++) {
    partner[i] = i;
    if (line[i] === "(") {
      stack.push(i);
    } else if (line[i] === ")") {
      const j = stack.pop();
      partner[i] = j;
      partner[j] = i;
    }
  }
  if (cross) {
    for (let p = 0; p + 1 < n; p++) {
      if (line[p] === "(" && line[p + 1] === "(") {
        const a = partner[p];
        const b = partner[p + 1];
        partner[p] = b;
        partner[b] = p;
        partner[p + 1] = a;
        partner[a] = p + 1;
        break;
      }
    }
  }
  return partner.map((j) => j + 1);
}

const out = [];
for (let c = 0; c < data[0]; c++) {
  const answer = swapGifts(data[3 * c + 1], data[3 * c + 2], data[3 * c + 3]);
  out.push(answer ? answer.join(" ") : "-1");
}
console.log(out.join("\n"));
