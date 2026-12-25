const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Write the generator functions every and together here.
function* every(first, gap) {}
function* together(sources) {}

let pos = 0;
const out = [];
for (let t = data[pos++]; t > 0; t--) {
  const s = data[pos++];
  const reads = new Array(s).fill(0);
  const sources = [];
  for (let i = 0; i < s; i++) {
    const inner = every(data[pos++], data[pos++]);
    sources.push({
      next() {
        reads[i]++;
        return inner.next();
      },
      [Symbol.iterator]() {
        return this;
      },
    });
  }
  const k = data[pos++];
  const given = [];
  if (k > 0) {
    for (const minute of together(sources)) {
      given.push(minute);
      if (given.length === k) break;
    }
  }
  out.push(given.length ? given.join(" ") : "none");
  out.push(reads.join(" "));
}
console.log(out.join("\n"));
