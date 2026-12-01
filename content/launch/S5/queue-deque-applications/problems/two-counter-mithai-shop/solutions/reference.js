const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Each counter is a queue of finish times on an array with a head index; every customer joins once.
// Times reach about 10^14, below 2^53, so plain numbers are exact.
const q = [[], []];
const head = [0, 0];

function pickCounter(a) {
  // Everyone whose packing ends at time a or earlier has left before the new customer looks.
  for (let c = 0; c < 2; c++) {
    while (head[c] < q[c].length && q[c][head[c]] <= a) head[c]++;
  }
  // Fewer people wins; a tie goes to counter A.
  return q[0].length - head[0] <= q[1].length - head[1] ? 0 : 1;
}

function joinCounter(c, a, s) {
  // Packing starts when the customer arrives or when the last person there is done, whichever is later.
  let start = a;
  if (head[c] < q[c].length && q[c][q[c].length - 1] > start) start = q[c][q[c].length - 1];
  const finish = start + s;
  q[c].push(finish);
  return finish;
}

const n = Number(data[0]);
const out = [];
for (let i = 0; i < n; i++) {
  const a = Number(data[1 + 2 * i]);
  const s = Number(data[2 + 2 * i]);
  const c = pickCounter(a);
  const finish = joinCounter(c, a, s);
  out.push((c === 0 ? "A" : "B") + " " + finish);
}
process.stdout.write(out.join("\n") + "\n");
