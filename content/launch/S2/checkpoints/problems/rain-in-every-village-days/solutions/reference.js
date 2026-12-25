const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function wetDays(g) {
  let days = 0;
  for (let j = 0; j < g[0].length; j++) {
    let everywhere = true;
    for (let i = 0; i < g.length; i++) {
      if (g[i][j] === 0) everywhere = false;
    }
    if (everywhere) days++;
  }
  return days;
}

const [r, c] = data;
const g = [];
for (let i = 0; i < r; i++) g.push(data.slice(2 + i * c, 2 + (i + 1) * c));
console.log(wetDays(g));
