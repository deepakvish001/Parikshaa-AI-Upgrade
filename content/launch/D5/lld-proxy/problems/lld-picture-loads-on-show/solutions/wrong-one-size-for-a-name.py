class Picture:
    def name(self):
        raise NotImplementedError

    def show(self):
        raise NotImplementedError

    def is_ready(self):
        raise NotImplementedError


class Loader:
    def load(self, name):
        raise NotImplementedError


class LazyPicture(Picture):
    def __init__(self, name, loader):
        self._name = name
        self._loader = loader
        self._size = None

    def name(self):
        return self._name

    def show(self):
        shared = LazyPicture.__dict__.get("sizes")
        if shared is None:
            LazyPicture.sizes = shared = {}
        if self._name not in shared:
            shared[self._name] = self._loader.load(self._name)
        self._size = shared[self._name]
        return f"{self._name} {self._size}"

    def is_ready(self):
        return self._size is not None


# ---- The program around your classes. ----
class Disk(Loader):
    def __init__(self):
        self.files = {}
        self.log = []

    def load(self, name):
        self.log.append(name)
        return self.files.get(name, 0)


class PlainPicture(Picture):
    def __init__(self, name, loader):
        self.title = name
        self.size = loader.load(name)

    def name(self):
        return self.title

    def show(self):
        return f"{self.title} {self.size}"

    def is_ready(self):
        return True


def main():
    disk = Disk()
    album = []
    for _ in range(int(input())):
        cmd, *a = input().split()
        if cmd == "file":
            disk.files[a[0]] = int(a[1])
        elif cmd == "add":
            album.append(LazyPicture(a[0], disk))
        elif cmd == "plain":
            album.append(PlainPicture(a[0], disk))
        elif cmd == "log":
            print(" ".join(disk.log) or "-")
            disk.log.clear()
        else:
            picture = album[int(a[0]) - 1]
            if cmd == "name":
                print(picture.name())
            elif cmd == "show":
                print(picture.show())
            else:
                print("yes" if picture.is_ready() else "no")


main()
