class Note:
    def __init__(self, id, author, topic, stars):
        self.id, self.author, self.topic, self.stars = id, author, topic, stars

    def copy(self):
        return Note(self.id, self.author, self.topic, self.stars)


class NoteRepository:
    def __init__(self):
        self._notes = {}

    def save(self, note):
        self.remove(note.id)
        self._notes[note.id] = note.copy()

    def by_id(self, id):
        found = self._where(lambda n: n.id == id)
        return found[0] if found else None

    def remove(self, id):
        return self._notes.pop(id, None) is not None

    def written_by(self, author):
        return self._where(lambda n: n.author == author)

    def about_topic(self, topic):
        return self._where(lambda n: n.topic == topic)

    def starred_at_least(self, stars):
        return sorted(self._where(lambda n: n.stars >= stars), key=lambda n: -n.stars)

    def _where(self, fits):
        return [n.copy() for n in self._notes.values() if fits(n)]


# ---- The program around your classes. ----
def main():
    repo = NoteRepository()
    last = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "save":
            last = Note(a[0], a[1], a[2], int(a[3]))
            repo.save(last)
        elif name == "touch":
            if last:
                last.stars = int(a[0])
        elif name in ("peek", "star"):
            note = repo.by_id(a[0])
            if note:
                note.stars = int(a[1])
                if name == "star":
                    repo.save(note)
        elif name == "wipe":
            notes = repo.written_by(a[0])
            for note in notes:
                note.stars = 0
            notes.clear()
        elif name == "remove":
            print("yes" if repo.remove(a[0]) else "no")
        elif name == "get":
            note = repo.by_id(a[0])
            print(f"{note.author} {note.topic} {note.stars}" if note else "none")
        else:
            if name == "by":
                notes = repo.written_by(a[0])
            elif name == "about":
                notes = repo.about_topic(a[0])
            else:
                notes = repo.starred_at_least(int(a[0]))
            print(" ".join(n.id for n in notes) or "-")


main()
