const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function champion(n, grid) {
  let bestPoints = -1, bestWins = -1, team = 0;
  for (let i = 0; i < n; i++) {
    let wins = 0, draws = 0;
    for (const ch of grid[i]) {
      if (ch === "W") wins++;
      if (ch === "D") draws++;
    }
    const points = 3 * wins + draws;
    if (points > bestPoints || (points === bestPoints && wins > bestWins)) {
      bestPoints = points;
      bestWins = wins;
      team = i + 1;
    }
  }
  return [team, bestPoints];
}

console.log(champion(Number(data[0]), data.slice(1)).join(" "));
