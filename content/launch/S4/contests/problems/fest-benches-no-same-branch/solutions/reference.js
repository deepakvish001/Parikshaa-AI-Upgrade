const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function seatBenches(k, branch) {
  const n = branch.length;
  const order = branch.map((_, i) => i).sort((x, y) => branch[x] - branch[y]);
  let biggest = 0;
  let run = 0;
  for (let p = 0; p < n; p++) {
    run = p > 0 && branch[order[p]] === branch[order[p - 1]] ? run + 1 : 1;
    biggest = Math.max(biggest, run);
  }
  const b = Math.max(biggest, Math.ceil(n / k));
  const bench = new Array(n);
  for (let p = 0; p < n; p++) bench[order[p]] = (p % b) + 1;
  return bench;
}

const bench = seatBenches(data[1], data.slice(2, 2 + data[0]));
let most = 0;
for (const x of bench) most = Math.max(most, x);
console.log(most);
console.log(bench.join(" "));
