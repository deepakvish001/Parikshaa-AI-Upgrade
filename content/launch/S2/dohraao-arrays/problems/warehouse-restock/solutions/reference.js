const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAX_ID = 1000;
const total = new Array(MAX_ID + 1).fill(0);
const seen = new Array(MAX_ID + 1).fill(false);

// Add up the quantity of every id, then list the ids that appeared with a total below r.
function restockList(ids, qty, r) {
  for (let k = 0; k < ids.length; k++) {
    total[ids[k]] += qty[k];
    seen[ids[k]] = true;
  }
  const low = [];
  for (let itemId = 1; itemId <= MAX_ID; itemId++) {
    if (seen[itemId]) {
      if (total[itemId] < r) low.push(itemId);
      total[itemId] = 0; // reset this box for the next test
      seen[itemId] = false;
    }
  }
  return low;
}

function main() {
  let pos = 0;
  const t = Number(data[pos++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[pos++]);
    const r = Number(data[pos++]);
    const ids = new Array(n);
    const qty = new Array(n);
    for (let k = 0; k < n; k++) {
      ids[k] = Number(data[pos++]);
      qty[k] = Number(data[pos++]);
    }
    const low = restockList(ids, qty, r);
    out.push(low.length > 0 ? low.join(" ") : "OK");
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
