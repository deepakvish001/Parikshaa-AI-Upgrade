class Photo {
  #caption;
  constructor(caption) {
    this.#caption = caption;
  }
  caption() {
    return this.#caption;
  }
  setCaption(text) {
    this.#caption = text;
  }
}

class Album {
  #photos = [];
  #notes = new Map();
  #cover = null;
  #has(photo) {
    return this.#photos.includes(photo);
  }
  add(photo) {
    if (this.#has(photo)) return false;
    this.#photos.push(photo);
    return true;
  }
  remove(photo) {
    if (!this.#has(photo)) return false;
    this.#photos = this.#photos.filter((p) => p !== photo);
    this.#notes.delete(photo);
    if (this.#cover === photo) this.#cover = null;
    return true;
  }
  setNote(photo, text) {
    if (!this.#has(photo)) return false;
    this.#notes.set(photo, text);
    return true;
  }
  captions() {
    return this.#photos.map((p) => this.#notes.get(p) ?? p.caption());
  }
  setCover(photo) {
    if (!this.#has(photo)) return false;
    this.#cover = photo;
    return true;
  }
  cover() {
    return this.#cover ?? this.#photos[0] ?? null;
  }
  copy() {
    const twin = new Album();
    twin.#photos = [...this.#photos];
    twin.#notes = new Map(this.#notes);
    twin.#cover = this.#cover;
    return twin;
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
