class Song {
  constructor(name, minutes) {
    this.name = name;
    this.minutes = minutes;
  }
}

class SongFilter {
  accepts(song) {
    throw new Error("write accepts in your class");
  }
}

class SongWalk {
  hasNext() {
    throw new Error("write hasNext in your class");
  }
  next() {
    throw new Error("write next in your class");
  }
}

class EverySong extends SongFilter {
  accepts(song) {
    return true;
  }
}

class PlaylistWalk extends SongWalk {
  #songs;
  #at;
  #step;
  #filter;
  constructor(songs, start, step, filter) {
    super();
    this.#songs = songs;
    this.#at = start;
    this.#step = step;
    this.#filter = filter;
  }
  #inside() {
    return this.#at >= 0 && this.#at < this.#songs.length;
  }
  hasNext() {
    while (this.#inside() && !this.#filter.accepts(this.#songs[this.#at])) this.#at += this.#step;
    return this.#inside();
  }
  next() {
    if (!this.hasNext()) return "none";
    const song = this.#songs[this.#at];
    this.#at += this.#step;
    return song.name;
  }
}

class Playlist {
  #songs = [];
  add(song) {
    this.#songs.push(song);
  }
  forward() {
    return this.matching(new EverySong());
  }
  backward() {
    return new PlaylistWalk(this.#songs, this.#songs.length - 1, -1, new EverySong());
  }
  matching(filter) {
    return new PlaylistWalk(this.#songs, 0, 1, filter);
  }
}

// ---- The program around your classes. ----
class AtLeast extends SongFilter {
  constructor(minutes) {
    super();
    this.minutes = minutes;
  }
  accepts(song) {
    return song.minutes >= this.minutes;
  }
}

class StartsWith extends SongFilter {
  constructor(letter) {
    super();
    this.letter = letter;
  }
  accepts(song) {
    return song.name.startsWith(this.letter);
  }
}

function start(playlist, [kind, value]) {
  if (kind === "forward") return playlist.forward();
  if (kind === "backward") return playlist.backward();
  return playlist.matching(kind === "long" ? new AtLeast(Number(value)) : new StartsWith(value));
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const playlist = new Playlist();
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  const names = [];
  if (name === "add") {
    playlist.add(new Song(a[0], Number(a[1])));
    continue;
  }
  if (name === "walk") {
    const walk = start(playlist, a);
    while (walk.hasNext() && walk.hasNext()) names.push(walk.next());
  } else {
    const walk = start(playlist, a.slice(1));
    for (let k = Number(a[0]); k > 0; k--) names.push(walk.next());
  }
  out.push(names.join(" ") || "-");
}
console.log(out.join("\n"));
