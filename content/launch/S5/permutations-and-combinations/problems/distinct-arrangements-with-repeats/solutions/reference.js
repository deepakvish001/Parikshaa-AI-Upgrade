const s = require("fs").readFileSync(0, "utf8").trim();

// a is the sorted array of tiles. Adds to out every distinct way to finish cur
// with the unused tiles, in dictionary order.
function buildArrangements(a, used, cur, out) {
  if (cur.length === a.length) {
    out.push(cur.join(""));
    return;
  }
  for (let i = 0; i < a.length; i++) {
    if (used[i]) continue;
    if (i > 0 && a[i] === a[i - 1] && !used[i - 1]) continue; // same letter, earlier copy free
    used[i] = true;
    cur.push(a[i]);
    buildArrangements(a, used, cur, out);
    cur.pop();
    used[i] = false;
  }
}

const a = s.split("").sort();
const out = [];
buildArrangements(a, new Array(a.length).fill(false), [], out);
out.push(String(out.length));
process.stdout.write(out.join("\n") + "\n");
