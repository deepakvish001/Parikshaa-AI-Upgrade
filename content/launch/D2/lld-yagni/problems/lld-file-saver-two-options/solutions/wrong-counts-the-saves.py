class Drive:
    def has(self, path):
        raise NotImplementedError

    def write(self, path, text):
        raise NotImplementedError


class FileSaver:
    def __init__(self, drive, folder="docs", replace=True):
        self._drive = drive
        self._folder = folder
        self._replace = replace
        self._times = {}

    def save(self, name, text):
        first = path = f"{self._folder}/{name}"
        number = self._times.get(name, 1) + 1
        self._times[name] = number
        if number > 2 and not self._replace:
            path = f"{first}-{number - 1}"
        while not self._replace and self._drive.has(path):
            path = f"{first}-{number}"
            number += 1
        self._drive.write(path, text)
        return path


# ---- The program around your classes. ----
class MemoryDrive(Drive):
    def __init__(self):
        self.files, self.writes = {}, 0

    def has(self, path):
        return path in self.files

    def write(self, path, text):
        self.files[path] = text
        self.writes += 1


def main():
    drive, savers = MemoryDrive(), {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "saver":
            if len(a) == 1:
                savers[a[0]] = FileSaver(drive)
            elif len(a) == 2:
                savers[a[0]] = FileSaver(drive, a[1])
            else:
                savers[a[0]] = FileSaver(drive, a[1], a[2] == "replace")
        elif name == "save":
            print(savers[a[0]].save(a[1], " ".join(a[2:])))
        elif name == "put":
            drive.files[a[0]] = " ".join(a[1:])
        elif name == "delete":
            drive.files.pop(a[0], None)
        elif name == "read":
            print(drive.files.get(a[0], "-"))
        else:
            print(drive.writes)


main()
