const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countSpikes(k, use) {
  let total = use[0], days = 1, spikes = 0;
  for (let i = 1; i < use.length; i++) {
    if (use[i] * days > total + k * days) spikes++;
    else { total += use[i]; days++; }
  }
  return spikes;
}

console.log(countSpikes(data[1], data.slice(2)));
