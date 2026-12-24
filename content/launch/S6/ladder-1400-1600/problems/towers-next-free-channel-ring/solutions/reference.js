const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Returns the channel given to each tower.
function giveChannels(n, wishes) {
  const look = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) look[i] = i;
  const given = [];
  for (const x of wishes) {
    let c = x;
    while (look[c] !== c) {
      look[c] = look[look[c]];
      c = look[c];
    }
    given.push(c);
    look[c] = (c % n) + 1;
  }
  return given;
}

console.log(giveChannels(data[0], data.slice(2, 2 + data[1])).join(" "));
