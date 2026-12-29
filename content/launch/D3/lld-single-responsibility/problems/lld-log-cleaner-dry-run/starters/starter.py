class LogFile:
    def __init__(self, name, kb, age):
        self.name, self.kb, self.age = name, kb, age


class Remover:
    def remove(self, file):
        raise NotImplementedError


class LogChooser:
    def __init__(self, days, keep):
        self.days, self.keep = days, keep

    def choose(self, files):
        return []  # TODO: the choosing belongs here


class DryRemover(Remover):
    def remove(self, file):
        return False


class CleanReport:
    def __init__(self, words):
        self._words = words

    def text(self):
        return self._words


# The old cleaner: one loop that chooses, removes and reports.
class LogCleaner:
    def __init__(self, chooser):
        self._chooser = chooser

    def run(self, files, remover):
        removed, freed, failed = 0, 0, ""
        for file in files:
            if file.age >= self._chooser.days:
                if remover.remove(file):
                    removed += 1
                    freed += file.kb
                else:
                    failed += " " + file.name
        return CleanReport(f"removed {removed} freed {freed} failed{failed or ' -'}")


# ---- The program around your classes. ----
class DiskRemover(Remover):
    def __init__(self, locked):
        self.locked, self.gone = locked, set()

    def remove(self, file):
        if file.name in self.locked:
            print("locked", file.name)
            return False
        print("rm", file.name)
        self.gone.add(file.name)
        return True


def names(files):
    print(" ".join(f.name for f in files) or "-")


def main():
    files, locked = [], set()
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "rule":
            chooser = LogChooser(int(a[0]), int(a[1]))
            cleaner = LogCleaner(chooser)
        elif name == "file":
            files.append(LogFile(a[0], int(a[1]), int(a[2])))
        elif name == "lock":
            locked.add(a[0])
        elif name == "choose":
            names(chooser.choose(files))
        elif name == "files":
            names(files)
        elif name == "dry":
            print(cleaner.run(files, DryRemover()).text())
        else:
            disk = DiskRemover(locked)
            print(cleaner.run(files, disk).text())
            files = [f for f in files if f.name not in disk.gone]


main()
