const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rules are strings "xyz". Return true if a top of one block can be reached.
function canTop(bottom, rules) {
  const above = new Map();
  for (const rule of rules) {
    const pair = rule.slice(0, 2);
    above.set(pair, (above.get(pair) || "") + rule[2]);
  }
  const failed = new Set();
  const build = (row) => {
    if (row.length === 1) return true;
    if (failed.has(row)) return false;
    const place = (i, higher) => {
      if (i === row.length - 1) return build(higher);
      for (const block of above.get(row.slice(i, i + 2)) || "") {
        if (place(i + 1, higher + block)) return true;
      }
      return false;
    };
    if (place(0, "")) return true;
    failed.add(row);
    return false;
  };
  return build(bottom);
}

console.log(canTop(data[0], data.slice(2)) ? "YES" : "NO");
