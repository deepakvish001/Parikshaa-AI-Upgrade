const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One box per song code from 0 to the largest code: top + 1 boxes. seen[x] = 1 once x was played.
function longestDistinctPrefix(a) {
  let top = 0;
  for (const x of a) if (x > top) top = x;
  const seen = new Uint8Array(top + 1);
  for (let i = 0; i < a.length; i++) {
    if (seen[a[i]] === 1) return i; // a[i] was played before: i songs
    seen[a[i]] = 1;
  }
  return a.length; // no song repeats
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(longestDistinctPrefix(a) + "\n");
