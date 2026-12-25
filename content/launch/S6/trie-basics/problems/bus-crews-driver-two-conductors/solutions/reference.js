const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function bestCrewScore(drivers, conductors) {
  const nxt = [new Map()];
  const passing = [[0], [0]];
  [drivers, conductors].forEach((codes, side) => {
    for (const code of codes) {
      let node = 0;
      for (const ch of code) {
        if (!nxt[node].has(ch)) {
          nxt[node].set(ch, nxt.length);
          nxt.push(new Map());
          passing[0].push(0);
          passing[1].push(0);
        }
        node = nxt[node].get(ch);
        passing[side][node]++;
      }
    }
  });
  let total = 0;
  for (let node = 1; node < nxt.length; node++) total += Math.min(passing[0][node], Math.floor(passing[1][node] / 2));
  return total;
}

const n = Number(data[0]);
console.log(bestCrewScore(data.slice(2, 2 + n), data.slice(2 + n)));
