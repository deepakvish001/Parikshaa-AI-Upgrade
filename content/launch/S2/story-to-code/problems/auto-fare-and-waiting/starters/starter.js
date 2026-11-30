const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the fare of one ride: d metres and w waiting minutes.
function fareOf(d, w) {
  // TODO: your code here
  return 0;
}

// Return a new array: box i holds the fare of ride i. Tip: call fareOf.
function rideFares(dist, wait) {
  const t = dist.length;
  const fares = new Array(t).fill(0);
  // TODO: your code here
  return fares;
}

const t = Number(data[0]);
const dist = new Array(t), wait = new Array(t);
for (let i = 0; i < t; i++) {
  dist[i] = Number(data[1 + 2 * i]);
  wait[i] = Number(data[2 + 2 * i]);
}
process.stdout.write(rideFares(dist, wait).join(" ") + "\n");
