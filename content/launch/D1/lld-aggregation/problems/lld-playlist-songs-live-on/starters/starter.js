class Song {
  constructor(title, seconds) {} // TODO
  title() {
    return "";
  }

  seconds() {
    return 0;
  }

  play() {}
  plays() {
    return 0;
  }
}

class Playlist {
  add(song) {}
  length() {
    return 0;
  }

  playAll() {}
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const songs = new Map();
const lists = new Map();
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  const song = songs.get(a);
  const list = lists.get(a);
  if (name === "song") {
    if (song) out.push("taken");
    else songs.set(a, new Song(a, Number(b)));
  } else if (name === "list") {
    if (list) out.push("taken");
    else lists.set(a, new Playlist());
  } else if (name === "play" || name === "plays") {
    if (!song) out.push("unknown");
    else if (name === "play") song.play();
    else out.push(song.plays());
  } else if (!list || (name === "add" && !songs.has(b))) out.push("unknown");
  else if (name === "add") list.add(songs.get(b));
  else if (name === "playall") list.playAll();
  else if (name === "length") out.push(list.length());
  else lists.delete(a);
}

console.log(out.join("\n"));
