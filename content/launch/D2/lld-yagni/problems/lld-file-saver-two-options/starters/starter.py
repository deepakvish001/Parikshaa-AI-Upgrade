class Drive:
    def has(self, path):
        raise NotImplementedError

    def write(self, path, text):
        raise NotImplementedError


class FileSaver:
    # TODO: two options are enough; find a free name when a file must stay
    def __init__(self, drive, folder="docs", replace=True, separator="/", ending="",
                 header="", footer="", upper=False, backup=False, copies=1, longest=0):
        self._drive = drive
        self._folder, self._replace = folder, replace
        self._separator, self._ending = separator, ending
        self._header, self._footer = header, footer
        self._upper, self._backup = upper, backup
        self._copies, self._longest = copies, longest

    def save(self, name, text):
        path = self._folder + self._separator + name + self._ending
        if self._longest > 0:
            text = text[:self._longest]
        if self._upper:
            text = text.upper()
        text = self._header + text + self._footer
        if self._drive.has(path) and not self._replace:
            return "refused"
        if self._backup:
            self._drive.write(path + ".old", text)
        for _ in range(self._copies):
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
