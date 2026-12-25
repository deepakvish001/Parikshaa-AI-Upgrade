const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function rainBarrel(cap, use, r) {
  let water = 0;
  let spilled = 0;
  for (const rain of r) {
    water += rain;
    if (water > cap) {
      spilled += water - cap;
      water = cap;
    }
    water = water > use ? water - use : 0;
  }
  return [spilled, water];
}

const [n, cap, use] = data;
console.log(rainBarrel(cap, use, data.slice(3, 3 + n)).join(" "));
