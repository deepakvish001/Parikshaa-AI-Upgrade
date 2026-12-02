const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // read t, then t playlists (n, then n song numbers); for each one print the
  // fewest songs to remove from the front so that no song is left twice.
  // TODO
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
