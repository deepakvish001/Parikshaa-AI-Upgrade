const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAX_ID = 1000000;

// Count every badge, then return the one badge that was scanned an odd number of times.
function oddOneOut(ids) {
  const cnt = new Int32Array(MAX_ID + 1);
  for (let k = 0; k < ids.length; k++) {
    cnt[ids[k]]++;
  }
  for (let badge = 1; badge <= MAX_ID; badge++) {
    if (cnt[badge] % 2 === 1) {
      return badge;
    }
  }
  return -1;
}

function main() {
  const n = Number(data[0]);
  const ids = [];
  for (let k = 1; k <= n; k++) ids.push(Number(data[k]));
  process.stdout.write(oddOneOut(ids) + "\n");
}

main();
