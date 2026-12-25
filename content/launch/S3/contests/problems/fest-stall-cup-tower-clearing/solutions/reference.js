const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a holds the cups in the order they are put. Return the tower, bottom first.
function cupsLeft(a) {
  const tower = [];
  const count = [];
  for (const v of a) {
    const c = tower.length > 0 && tower[tower.length - 1] === v ? count[count.length - 1] + 1 : 1;
    tower.push(v);
    count.push(c);
    if (c === v) {
      tower.length -= v;
      count.length -= v;
    }
  }
  return tower;
}

const tower = cupsLeft(data.slice(1));
console.log(tower.length);
if (tower.length > 0) console.log(tower.join(" "));
