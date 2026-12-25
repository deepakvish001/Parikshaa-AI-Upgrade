const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// One number for each group: 1 for A, 2 for B, 4 for +.
function codes(text) {
  const out = [];
  let value = 0;
  for (const ch of text) {
    if (ch === "A") value |= 1;
    else if (ch === "B") value |= 2;
    else if (ch === "+" || ch === "-") {
      out.push(value | (ch === "+" ? 4 : 0));
      value = 0;
    }
  }
  return out;
}

// Return [patients served, position of the first bag left or 0].
function serveLine(bags, patients) {
  const stock = [[], [], [], [], [], [], [], []];
  codes(bags).forEach((group, i) => stock[group].push(i + 1));
  const head = [0, 0, 0, 0, 0, 0, 0, 0];
  let served = 0;
  for (const need of codes(patients)) {
    let best = 1e9;
    let pick = -1;
    for (let g = 0; g < 8; g++) {
      if ((g & ~need) === 0 && head[g] < stock[g].length && stock[g][head[g]] < best) {
        best = stock[g][head[g]];
        pick = g;
      }
    }
    if (pick >= 0) {
      head[pick]++;
      served++;
    }
  }
  let first = 0;
  for (let g = 0; g < 8; g++) {
    if (head[g] < stock[g].length && (first === 0 || stock[g][head[g]] < first)) first = stock[g][head[g]];
  }
  return [served, first];
}

console.log(serveLine(data[0], data[1]).join(" "));
