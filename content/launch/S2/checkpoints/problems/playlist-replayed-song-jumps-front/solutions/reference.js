const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function replaySongs(n, ks) {
  const songs = [];
  for (let i = 1; i <= n; i++) songs.push(i);
  for (const k of ks) {
    const chosen = songs[k - 1];
    for (let i = k - 1; i > 0; i--) songs[i] = songs[i - 1];
    songs[0] = chosen;
  }
  return songs;
}

const [n, q] = data;
console.log(replaySongs(n, data.slice(2, 2 + q)).join(" "));
