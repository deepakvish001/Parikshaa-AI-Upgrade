class Track {
  constructor(name, artist) {
    this.name = name;
    this.artists = [artist];
  }
}

class Album {
  constructor(title, owner = null) {
    this.title = title;
    this.owner = owner; // null: a compilation
    this.tracks = [];
  }
  isBy(artist) {
    return this.owner === artist || this.tracks.some((t) => t.artists.includes(artist));
  }
}

class Catalogue {
  #artists = new Set();
  #albums = new Map();
  #tracks = new Map();
  addArtist(name) {
    if (this.#artists.has(name)) return false;
    this.#artists.add(name);
    return true;
  }
  addAlbum(title, artist) {
    return this.#artists.has(artist) && this.#add(new Album(title, artist));
  }
  addCompilation(title) {
    return this.#add(new Album(title));
  }
  #add(album) {
    if (this.#albums.has(album.title)) return false;
    this.#albums.set(album.title, album);
    return true;
  }
  addTrack(track, album) {
    const home = this.#albums.get(album);
    if (this.#tracks.has(track) || !home || home.owner === null) return false;
    const made = new Track(track, home.owner);
    this.#tracks.set(track, made);
    home.tracks.push(made);
    return true;
  }
  addGuest(track, artist) {
    const found = this.#tracks.get(track);
    if (!found || !this.#artists.has(artist) || found.artists.includes(artist)) return false;
    found.artists.push(artist);
    return true;
  }
  include(track, compilation) {
    const found = this.#tracks.get(track);
    const album = this.#albums.get(compilation);
    if (!found || !album || album.owner !== null || album.tracks.includes(found)) return false;
    album.tracks.push(found);
    return true;
  }
  deleteAlbum(title) {
    if (!this.#albums.delete(title)) return false;
    this.#cleanUp();
    return true;
  }
  deleteArtist(name) {
    if (!this.#artists.delete(name)) return false;
    for (const album of [...this.#albums.values()]) if (album.owner === name) this.#albums.delete(album.title);
    for (const track of this.#tracks.values()) track.artists = track.artists.filter((a) => a !== name);
    this.#cleanUp();
    return true;
  }
  #cleanUp() {
    for (const track of [...this.#tracks.values()]) {
      const homes = [...this.#albums.values()].filter((album) => album.tracks.includes(track));
      if (track.artists.length && homes.length) continue;
      this.#tracks.delete(track.name);
      for (const album of homes) {
        album.tracks = album.tracks.filter((t) => t !== track);
        if (!album.tracks.length) this.#albums.delete(album.title);
      }
    }
  }
  tracks(title) {
    return (this.#albums.get(title)?.tracks ?? []).map((t) => t.name);
  }
  artists(track) {
    return [...(this.#tracks.get(track)?.artists ?? [])];
  }
  albums(artist) {
    return [...this.#albums.values()].filter((album) => album.isBy(artist)).map((album) => album.title);
  }
  allTracks() {
    return [...this.#tracks.keys()];
  }
  hasAlbum(title) {
    return this.#albums.has(title);
  }
}

// ---- The program around your class. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const both = [new Catalogue(), new Catalogue()];
const calls = {
  artist: "addArtist", album: "addAlbum", comp: "addCompilation", track: "addTrack", guest: "addGuest",
  include: "include", delalbum: "deleteAlbum", delartist: "deleteArtist", tracks: "tracks",
  artists: "artists", albums: "albums", all: "allTracks", has: "hasAlbum",
};
let now = both[0];
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "use") {
    now = both[Number(a[0]) - 1];
    continue;
  }
  const got = now[calls[name]](...a);
  out.push(Array.isArray(got) ? got.join(" ") || "-" : got ? "yes" : "no");
}
console.log(out.join("\n"));
