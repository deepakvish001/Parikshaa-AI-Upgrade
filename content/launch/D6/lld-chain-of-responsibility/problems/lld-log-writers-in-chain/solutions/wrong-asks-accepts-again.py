class Page:
    def __init__(self):
        self.lines = []

    def add(self, line):
        self.lines.append(line)


class LogHandler:
    _next = None

    def set_next(self, next):
        self._next = next
        return next

    def log(self, level, area, text):
        taken = self.accepts(level, area)
        if taken:
            self.write(area, text)
        if self._next is None or (self.accepts(level, area) and self.stops()):
            return int(taken)
        return int(taken) + self._next.log(level, area, text)

    def accepts(self, level, area):
        raise NotImplementedError

    def write(self, area, text):
        raise NotImplementedError

    def stops(self):
        return False


class AreaLogger(LogHandler):
    def __init__(self, area, level, page, last):
        self._area, self._level = area, level
        self._page, self._last = page, last

    def set_level(self, level):
        self._level = level

    def accepts(self, level, area):
        fits = self._area in ("all", area) or area.startswith(self._area + "-")
        return fits and level >= self._level

    def write(self, area, text):
        self._page.add(f"{area}: {text}")

    def stops(self):
        return self._last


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
