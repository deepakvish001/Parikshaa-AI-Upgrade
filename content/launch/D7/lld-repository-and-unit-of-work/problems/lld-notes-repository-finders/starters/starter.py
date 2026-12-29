class Note:
    def __init__(self, id, author, topic, stars):
        self.id, self.author, self.topic, self.stars = id, author, topic, stars

    def copy(self):
        return Note(self.id, self.author, self.topic, self.stars)


class NoteRepository:
    def save(self, note):
        pass  # TODO

    def by_id(self, id):
        return None

    def remove(self, id):
        return False

    def written_by(self, author):
        return []

    def about_topic(self, topic):
        return []

    def starred_at_least(self, stars):
        return []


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
