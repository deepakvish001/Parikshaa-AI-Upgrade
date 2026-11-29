const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One pass gives both answers. They come back together in a small array.
function stats(a) {
  let total = 0;
  let evens = 0;
  for (const x of a) {
    total += x;
    if (x % 2 === 0) evens++;
  }
  return [total, evens];
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const [total, evens] = stats(a);
process.stdout.write(total + " " + evens + "\n");
