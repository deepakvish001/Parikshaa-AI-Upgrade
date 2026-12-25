const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// first is line 1. Return line n.
function lineAt(first, n) {
  let line = first;
  for (let step = 1; step < n; step++) {
    const out = [];
    let i = 0;
    while (i < line.length) {
      let j = i;
      while (j < line.length && line[j] === line[i]) j++;
      out.push(String(j - i), line[i]);
      i = j;
    }
    line = out.join("");
  }
  return line;
}

console.log(lineAt(data[1], Number(data[0])));
