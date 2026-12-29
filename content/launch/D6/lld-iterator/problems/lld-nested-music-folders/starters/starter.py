class SongWalk:
    def has_next(self):
        raise NotImplementedError

    def next(self):
        raise NotImplementedError


class Entry:
    def walk(self):
        raise NotImplementedError


class FolderWalk(SongWalk):
    def has_next(self):
        return False  # TODO

    def next(self):
        return "none"


class Song(Entry):
    def __init__(self, name):
        pass  # TODO

    def walk(self):
        return FolderWalk()


class Folder(Entry):
    def add(self, entry):
        pass  # TODO

    def walk(self):
        return FolderWalk()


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
