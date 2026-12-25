const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest row as a string, or "-1".
function ticketBoard(n, u, k) {
  const z = n - u, blocks = k + 1;
  for (let start = 0; start < 2; start++) {
    const nb = start === 0 ? Math.floor((blocks + 1) / 2) : Math.floor(blocks / 2);
    const ub = blocks - nb;
    if (nb > z || ub > u || (nb === 0 && z > 0) || (ub === 0 && u > 0)) continue;
    const parts = [];
    let seenN = 0, seenU = 0;
    for (let i = 0; i < blocks; i++) {
      const letter = (i + start) % 2 === 0 ? "N" : "U";
      let size = 1;
      if (letter === "N") {
        if (++seenN === 1) size = z - nb + 1;
      } else {
        if (++seenU === ub) size = u - ub + 1;
      }
      parts.push(letter.repeat(size));
    }
    return parts.join("");
  }
  return "-1";
}

console.log(ticketBoard(data[0], data[1], data[2]));
