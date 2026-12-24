const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestEarning(river, station, f) {
  let atRiver = river[0], atStation = station[0];
  for (let i = 1; i < river.length; i++) {
    const a = river[i] + Math.max(atRiver, atStation - f);
    const b = station[i] + Math.max(atStation, atRiver - f);
    atRiver = a;
    atStation = b;
  }
  return Math.max(atRiver, atStation);
}

const [n, f] = data;
console.log(bestEarning(data.slice(2, 2 + n), data.slice(2 + n), f));
