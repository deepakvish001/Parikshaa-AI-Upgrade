const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Seats are numbered from 1 in the story; boxes are numbered from 0.
function swapSeats(a, i, j) {
  const x = i - 1;
  const y = j - 1;
  const tmp = a[x];
  a[x] = a[y];
  a[y] = tmp;
}

function main() {
  let pos = 0;
  const n = Number(data[pos++]);
  const q = Number(data[pos++]);
  const a = new Array(n);
  for (let k = 0; k < n; k++) a[k] = Number(data[pos++]);
  for (let r = 0; r < q; r++) {
    const i = Number(data[pos++]);
    const j = Number(data[pos++]);
    swapSeats(a, i, j);
  }
  process.stdout.write(a.join(" ") + "\n");
}

main();
