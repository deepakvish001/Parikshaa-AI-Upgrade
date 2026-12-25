// Write makeMeter here: it returns a function that takes one value.
function makeMeter(start) {
  return function read(value) {
    return 0;
  };
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const n = data[at++];
const q = data[at++];
const meters = [null];
for (let i = 0; i < n; i++) meters.push(makeMeter(data[at++]));
const out = [];
for (let i = 0; i < q; i++) {
  const read = meters[data[at++]];
  out.push(read(data[at++]));
}
console.log(out.join("\n"));
