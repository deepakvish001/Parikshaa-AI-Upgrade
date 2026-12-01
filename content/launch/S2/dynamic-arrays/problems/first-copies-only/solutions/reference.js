const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAX_TOKEN = 1000000;

// A NEW array with the first copy of each token, in the order they first appear.
function firstCopies(v) {
  const seen = new Uint8Array(MAX_TOKEN + 1);
  const firsts = [];
  for (let i = 0; i < v.length; i++) {
    const x = v[i];
    if (seen[x]) continue;
    seen[x] = 1;
    firsts.push(x);
  }
  return firsts;
}

const n = Number(data[0]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[1 + i]));
const firsts = firstCopies(v);
process.stdout.write(firsts.length + "\n" + firsts.join(" ") + "\n");
