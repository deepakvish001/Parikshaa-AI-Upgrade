class Catalogue {
  // TODO: add classes of your own where they help
  addArtist(name) {
    return false;
  }

  addAlbum(title, artist) {
    return false;
  }

  addCompilation(title) {
    return false;
  }

  addTrack(track, album) {
    return false;
  }

  addGuest(track, artist) {
    return false;
  }

  include(track, compilation) {
    return false;
  }

  deleteAlbum(title) {
    return false;
  }

  deleteArtist(name) {
    return false;
  }

  tracks(title) {
    return [];
  }

  artists(track) {
    return [];
  }

  albums(artist) {
    return [];
  }

  allTracks() {
    return [];
  }

  hasAlbum(title) {
    return false;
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
