const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. k can be 10^18, past 2^53: how do you keep it exact?
function solve(data) {
  // TODO: data is n, q, the n badges, then the commands; return the printed lines
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
