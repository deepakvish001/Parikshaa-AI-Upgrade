class Song {
  #title;
  #seconds;
  #plays = 0;
  constructor(title, seconds) {
    this.#title = title;
    this.#seconds = seconds;
  }
  title() {
    return this.#title;
  }
  seconds() {
    return this.#seconds;
  }
  play() {
    this.#plays++;
  }
  plays() {
    return this.#plays;
  }
}

class Playlist {
  #songs = [];
  add(song) {
    this.#songs.push(song);
  }
  length() {
    return this.#songs.reduce((sum, song) => sum + song.seconds(), 0);
  }
  playAll() {
    for (const song of this.#songs) song.play();
  }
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
