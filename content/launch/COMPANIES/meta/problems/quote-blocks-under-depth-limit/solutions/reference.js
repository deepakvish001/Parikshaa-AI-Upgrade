const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestDeletes(s, k) {
  let openBlocks = 0;
  let removed = 0;
  for (const c of s) {
    if (c === "(") {
      if (openBlocks < k) openBlocks++;
      else removed++;
    } else if (c === ")") {
      if (openBlocks > 0) openBlocks--;
      else removed++;
    }
  }
  return removed + openBlocks;
}

console.log(fewestDeletes(data[2], Number(data[1])));
