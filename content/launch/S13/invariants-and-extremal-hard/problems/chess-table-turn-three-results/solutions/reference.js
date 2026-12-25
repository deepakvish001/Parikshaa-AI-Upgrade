const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// table is an array of n strings. Return the rows of the smallest table.
function smallestTable(n, table) {
  const beat = table.map((row) => Uint8Array.from(row, Number));
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (!beat[i][j]) continue;
      const came = new Int32Array(n).fill(-2);
      came[j] = -1;
      const line = [j];
      let last = -1;
      for (let head = 0; head < line.length; head++) {
        const v = line[head];
        if (v > j && beat[v][i]) {
          last = v;
          break;
        }
        for (let w = i + 1; w < n; w++) {
          if (beat[v][w] && came[w] === -2) {
            came[w] = v;
            line.push(w);
          }
        }
      }
      if (last < 0) continue;
      beat[i][j] = 0;
      beat[j][i] = 1;
      let loser = i;
      while (last >= 0) {
        beat[last][loser] = 0;
        beat[loser][last] = 1;
        loser = last;
        last = came[last];
      }
    }
  }
  return beat.map((row) => row.join(""));
}

console.log(smallestTable(Number(data[0]), data.slice(1)).join("\n"));
