const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print. d can be 10^18 in size: a Number is not exact there.
function solve(data) {
  // TODO: data is t, then for each command "HH:MM" and d: 1 line HH:MM per command
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
