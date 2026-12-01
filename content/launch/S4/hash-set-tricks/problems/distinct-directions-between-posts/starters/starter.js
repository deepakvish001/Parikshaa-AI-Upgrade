const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const x = [], y = [];   // the posts
for (let i = 0; i < n; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
// TODO: count the different wire directions over all pairs of posts
const count = 0;
process.stdout.write(count + "\n");
