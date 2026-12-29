class LogFile:
    def __init__(self, name, kb, age):
        self.name, self.kb, self.age = name, kb, age


class Remover:
    def remove(self, file):
        raise NotImplementedError


class LogChooser:
    def __init__(self, days, keep):
        self._days, self._keep = days, keep

    def choose(self, files):
        order = sorted(files, key=lambda f: (-f.age, f.name))
        may_go = order[:max(0, len(order) - self._keep)]
        return [f for f in may_go if f.age >= self._days]


class DryRemover(Remover):
    def remove(self, file):
        return True


class CleanReport:
    def __init__(self):
        self._removed = 0
        self._freed = 0
        self._failed = []

    def add_removed(self, file):
        self._removed += 1
        self._freed += file.kb

    def add_failed(self, file):
        self._failed.append(file.name)

    def text(self):
        return f"removed {self._removed} freed {self._freed} failed {' '.join(self._failed) or '-'}"


class LogCleaner:
    def __init__(self, chooser):
        self._chooser = chooser
        self._report = CleanReport()

    def run(self, files, remover):
        report = self._report
        for file in self._chooser.choose(files):
            if remover.remove(file):
                report.add_removed(file)
            else:
                report.add_failed(file)
        return report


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
