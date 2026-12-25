const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

// masts[i] is [x, y, h]. Return how many tops are seen from (0, 0).
function visibleTops(masts) {
  const rays = masts.map(([x, y, h]) => {
    const g = common(Math.abs(x), Math.abs(y));
    return [x / g, y / g, g, h];
  });
  rays.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  let seen = 0;
  let bestH = 0;
  let bestG = 1;
  for (let i = 0; i < rays.length; i++) {
    const [dx, dy, g, h] = rays[i];
    if (i === 0 || dx !== rays[i - 1][0] || dy !== rays[i - 1][1]) {
      bestH = 0;
      bestG = 1;
    }
    if (h * bestG > bestH * g) {
      seen++;
      bestH = h;
      bestG = g;
    }
  }
  return seen;
}

const masts = [];
for (let i = 1; i < data.length; i += 3) masts.push([data[i], data[i + 1], data[i + 2]]);
console.log(visibleTops(masts));
