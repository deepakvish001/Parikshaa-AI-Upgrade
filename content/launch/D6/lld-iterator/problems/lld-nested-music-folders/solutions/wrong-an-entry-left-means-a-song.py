class SongWalk:
    def has_next(self):
        raise NotImplementedError

    def next(self):
        raise NotImplementedError


class Entry:
    def walk(self):
        raise NotImplementedError


class OneSongWalk(SongWalk):
    def __init__(self, name):
        self._name, self._given = name, False

    def has_next(self):
        return not self._given

    def next(self):
        if self._given:
            return "none"
        self._given = True
        return self._name


class Song(Entry):
    def __init__(self, name):
        self._name = name

    def walk(self):
        return OneSongWalk(self._name)


class FolderWalk(SongWalk):
    def __init__(self, entries):
        self._entries, self._place, self._current = entries, 0, None

    def has_next(self):
        while self._current is None or not self._current.has_next():
            if self._place == len(self._entries):
                return False
            self._current = self._entries[self._place].walk()
            self._place += 1
        return True

    def _look(self):
        return FolderWalk.has_next(self)

    def next(self):
        return self._current.next() if self._look() else "none"


class HastyWalk(FolderWalk):
    def has_next(self):
        return self._place < len(self._entries) or (self._current is not None and self._current.has_next())


class Folder(Entry):
    def __init__(self):
        self._entries = []

    def add(self, entry):
        self._entries.append(entry)

    def walk(self):
        return HastyWalk(self._entries)


# ---- The program around your classes. ----
log = []


class RemoteWalk(SongWalk):
    def __init__(self, name, size):
        self.name, self.size, self.at = name, size, 0

    def has_next(self):
        return self.at < self.size

    def next(self):
        if self.at == self.size:
            return "none"
        self.at += 1
        log.append(f"take:{self.name}-{self.at}")
        return f"{self.name}-{self.at}"


class Remote(Entry):
    def __init__(self, name, size):
        self.name, self.size = name, size

    def walk(self):
        log.append("open:" + self.name)
        return RemoteWalk(self.name, self.size)


def main():
    folders, walks = {"lib": Folder()}, {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name in ("folder", "song", "remote"):
            walks.clear()
            entry = Song(a[1]) if name == "song" else Remote(a[1], int(a[2])) if name == "remote" else Folder()
            folders[a[0]].add(entry)
            if name == "folder":
                folders[a[1]] = entry
        elif name == "walk":
            walks[a[0]] = folders[a[1]].walk()
        elif name == "more":
            print("yes" if walks[a[0]].has_next() else "no")
        elif name == "next":
            print(" ".join([walks[a[0]].next() for _ in range(int(a[1]))]))
        else:
            print(" ".join(log) or "-")
            log.clear()


main()
