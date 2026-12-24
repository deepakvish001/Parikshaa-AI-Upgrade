const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestPick(ripe) {
  let before = 0;
  let last = 0;
  for (const guavas of ripe) {
    [before, last] = [last, Math.max(last, before + guavas)];
  }
  return last;
}

console.log(bestPick(data.slice(1)));
