const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestLoyalty(a) {
  let best = 0;
  let dish = 0;
  for (let j = 0; j < 20; j++) {
    let run = 0;
    for (const x of a) {
      if ((x >> j) & 1) {
        run++;
        if (run > best) {
          best = run;
          dish = j + 1;
        }
      } else {
        run = 0;
      }
    }
  }
  return [best, dish];
}

console.log(longestLoyalty(data.slice(1, 1 + data[0])).join(" "));
