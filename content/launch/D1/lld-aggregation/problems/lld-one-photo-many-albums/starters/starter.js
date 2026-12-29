class Photo {
  constructor(caption) {} // TODO
  caption() {
    return "";
  }

  setCaption(text) {}
}

class Album {
  add(photo) {
    return false;
  }

  remove(photo) {
    return false;
  }

  setNote(photo, text) {
    return false;
  }

  captions() {
    return [];
  }

  setCover(photo) {
    return false;
  }

  cover() {
    return null;
  }

  copy() {
    return new Album();
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const photos = new Map();
const albums = new Map();
const onPair = { add: "add", remove: "remove", cover: "setCover", note: "setNote" };
for (const row of rows.slice(1)) {
  const [name, a, b, text] = row.trim().split(" ");
  const album = albums.get(a);
  if (name === "photo") {
    if (photos.has(a)) out.push("taken");
    else photos.set(a, new Photo(b));
  } else if (name === "album") {
    if (album) out.push("taken");
    else albums.set(a, new Album());
  } else if (name === "caption") {
    if (!photos.has(a)) out.push("unknown");
    else photos.get(a).setCaption(b);
  } else if (!album || (name in onPair && !photos.has(b))) out.push("unknown");
  else if (name in onPair) out.push(album[onPair[name]](photos.get(b), text) ? "yes" : "no");
  else if (name === "show") out.push(album.captions().join(" ") || "-");
  else if (name === "front") {
    const front = album.cover();
    const names = [...photos.keys()].filter((p) => photos.get(p) === front);
    out.push(front === null ? "nothing" : (names[0] ?? "stranger"));
  } else if (name === "copy") {
    if (albums.has(b)) out.push("taken");
    else albums.set(b, album.copy());
  } else albums.delete(a);
}

console.log(out.join("\n"));
