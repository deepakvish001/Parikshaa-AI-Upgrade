class Note {
  constructor(id, author, topic, stars) {
    this.id = id;
    this.author = author;
    this.topic = topic;
    this.stars = stars;
  }

  copy() {
    return new Note(this.id, this.author, this.topic, this.stars);
  }
}

class NoteRepository {
  save(note) {} // TODO
  byId(id) {
    return null;
  }

  remove(id) {
    return false;
  }

  writtenBy(author) {
    return [];
  }

  aboutTopic(topic) {
    return [];
  }

  starredAtLeast(stars) {
    return [];
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const ids = (notes) => notes.map((n) => n.id).join(" ") || "-";
const repo = new NoteRepository();
let last = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "save") {
    last = new Note(a[0], a[1], a[2], Number(a[3]));
    repo.save(last);
  } else if (name === "touch") {
    if (last) last.stars = Number(a[0]);
  } else if (name === "peek" || name === "star") {
    const note = repo.byId(a[0]);
    if (note) {
      note.stars = Number(a[1]);
      if (name === "star") repo.save(note);
    }
  } else if (name === "wipe") {
    const notes = repo.writtenBy(a[0]);
    for (const n of notes) n.stars = 0;
    notes.length = 0;
  } else if (name === "remove") out.push(repo.remove(a[0]) ? "yes" : "no");
  else if (name === "get") {
    const n = repo.byId(a[0]);
    out.push(n ? `${n.author} ${n.topic} ${n.stars}` : "none");
  } else if (name === "by") out.push(ids(repo.writtenBy(a[0])));
  else if (name === "about") out.push(ids(repo.aboutTopic(a[0])));
  else out.push(ids(repo.starredAtLeast(Number(a[0]))));
}

console.log(out.join("\n"));
