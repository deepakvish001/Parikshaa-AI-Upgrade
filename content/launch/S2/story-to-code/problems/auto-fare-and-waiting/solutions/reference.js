const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Base fare 30 covers the first 1500 m. Every started km after that costs 15.
// The first 5 waiting minutes are free; every later minute costs 1.
function fareOf(d, w) {
  let km = 0;
  if (d > 1500) km = Math.floor((d - 1500 + 999) / 1000);
  let late = 0;
  if (w > 5) late = w - 5;
  return 30 + 15 * km + late;
}

function rideFares(dist, wait) {
  const t = dist.length;
  const fares = new Array(t).fill(0);
  for (let i = 0; i < t; i++) fares[i] = fareOf(dist[i], wait[i]);
  return fares;
}

const t = Number(data[0]);
const dist = new Array(t), wait = new Array(t);
for (let i = 0; i < t; i++) {
  dist[i] = Number(data[1 + 2 * i]);
  wait[i] = Number(data[2 + 2 * i]);
}
process.stdout.write(rideFares(dist, wait).join(" ") + "\n");
