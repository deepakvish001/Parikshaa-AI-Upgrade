const [n, s] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [difference, string of L and R].
function splitStones(n, s) {
  const total = n * s + (n * (n - 1)) / 2;
  const k = Math.floor(n / 2);
  const low = k * s + (k * (k - 1)) / 2;
  const goal = Math.min(Math.floor(total / 2), low + k * (n - k));
  const full = Math.floor((goal - low) / (n - k)), rest = (goal - low) % (n - k);
  const side = new Array(n).fill("R");
  for (let i = 0; i < k; i++) {
    let move = 0;
    if (i >= k - full) move = n - k;
    else if (i === k - full - 1) move = rest;
    side[i + move] = "L";
  }
  return [total - 2 * goal, side.join("")];
}

console.log(splitStones(n, s).join("\n"));
