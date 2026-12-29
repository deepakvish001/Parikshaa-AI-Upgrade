class Page:
    def __init__(self):
        self.lines = []

    def add(self, line):
        self.lines.append(line)


class LogHandler:
    def set_next(self, next):
        return next  # TODO

    def log(self, level, area, text):
        return 0

    def accepts(self, level, area):
        return False

    def write(self, area, text):
        pass

    def stops(self):
        return False


class AreaLogger(LogHandler):
    def __init__(self, area, level, page, last):
        pass

    def set_level(self, level):
        pass


# ---- The program around your classes. ----
class EveryNth(LogHandler):
    def __init__(self, n, page):
        self.n, self.page, self.seen = n, page, 0

    def accepts(self, level, area):
        self.seen += 1
        return self.seen % self.n == 0

    def write(self, area, text):
        self.page.add(f"no {self.seen} {area}")


def main():
    handlers, pages = {}, {}
    for _ in range(int(input())):
        word, name, *a = input().split()
        if word == "area":
            page = pages.setdefault(a[2], Page())
            handlers[name] = AreaLogger(a[0], int(a[1]), page, a[3] == "stop")
        elif word == "every":
            handlers[name] = EveryNth(int(a[0]), pages.setdefault(a[1], Page()))
        elif word == "chain":
            at = handlers[name]
            for other in a:
                at = at.set_next(handlers[other])
        elif word == "level":
            handlers[name].set_level(int(a[0]))
        elif word == "log":
            print(handlers[name].log(int(a[0]), a[1], " ".join(a[2:])))
        else:
            page = pages.setdefault(name, Page())
            print(" | ".join(page.lines) or "-")
            page.lines = []


main()
