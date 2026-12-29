class Build:
    def run(self):
        result = "ok"
        steps = [("fetch", self.fetch), ("compile", self.compile), ("test", self.test), ("pack", self.pack)]
        for name, step in steps:
            if self.skips(name):
                continue
            try:
                step()
            except ValueError:
                result = "failed-" + name
                break
        try:
            if not self.skips("clean"):
                self.clean()
        except ValueError:
            if result == "ok":
                result = "failed-clean"
        return result

    def skips(self, step):
        return False

    def fetch(self):
        pass

    def compile(self):
        raise NotImplementedError

    def test(self):
        pass

    def pack(self):
        raise NotImplementedError

    def clean(self):
        pass


class LibraryBuild(Build):
    def __init__(self, log):
        self._log = log

    def compile(self):
        self._log.add("compile")

    def test(self):
        self._log.add("test")

    def pack(self):
        self._log.add("pack")

    def clean(self):
        self._log.add("clean")


class QuickBuild(LibraryBuild):
    def skips(self, step):
        return step == "test"


# ---- The program around your classes. ----
class Log:
    def __init__(self):
        self.words = []

    def add(self, word):
        self.words.append(word)


class ScriptBuild(Build):
    def __init__(self, log, skipped, failing):
        self.log, self.skipped, self.failing = log, skipped.split(","), failing.split(",")

    def step(self, name):
        self.log.add(name)
        if name in self.failing:
            raise ValueError(name)

    def skips(self, step):
        return step in self.skipped

    def fetch(self):
        self.step("fetch")

    def compile(self):
        self.step("compile")

    def test(self):
        self.step("test")

    def pack(self):
        self.step("pack")

    def clean(self):
        self.step("clean")


class ChangedBuild(Build):
    def __init__(self, log, fresh):
        self.log, self.fresh, self.idle = log, fresh, False

    def skips(self, step):
        return self.idle and step in ("test", "pack")

    def compile(self):
        self.log.add("compile")
        self.idle = not self.fresh

    def test(self):
        self.log.add("test")

    def pack(self):
        self.log.add("pack")

    def clean(self):
        self.log.add("clean")
        self.idle = False


def main():
    log = Log()
    build = None
    for _ in range(int(input())):
        name, *rest = input().split()
        if name == "library":
            build = LibraryBuild(log)
        elif name == "quick":
            build = QuickBuild(log)
        elif name == "script":
            build = ScriptBuild(log, rest[0], rest[1])
        elif name == "changed":
            build = ChangedBuild(log, rest[0] == "1")
        log.words = []
        result = build.run()
        print(*log.words, result)


main()
