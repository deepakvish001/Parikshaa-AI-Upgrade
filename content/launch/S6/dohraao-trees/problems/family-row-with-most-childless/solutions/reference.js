const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function busiestRow(n, parent) {
  const row = new Int32Array(n + 1);
  const tally = new Int32Array(n);
  const hasChild = new Uint8Array(n + 1);
  for (let i = 2; i <= n; i++) {
    row[i] = row[parent[i]] + 1;
    hasChild[parent[i]] = 1;
  }
  for (let i = 1; i <= n; i++) {
    if (!hasChild[i]) tally[row[i]]++;
  }
  let best = 0;
  for (let r = 1; r < n; r++) {
    if (tally[r] >= tally[best]) best = r;
  }
  return [best, tally[best]];
}

const n = data[0];
console.log(busiestRow(n, [0, 0, ...data.slice(1)]).join(" "));
