class Printer:
    _by_floor = {}
    _made = 0

    def __init__(self, home):
        self._home = home
        self._papers = []
        Printer._made += 1

    @classmethod
    def for_floor(cls, floor):
        if not cls._is_floor(floor):
            return None
        if floor not in cls._by_floor:
            cls._by_floor[floor] = cls(floor)
        return cls._by_floor[floor]

    @classmethod
    def share(cls, floor, other):
        if not cls._is_floor(floor) or not cls._is_floor(other):
            return False
        if floor == other or floor in cls._by_floor:
            return False
        source = cls.for_floor(other)
        twin = cls.__new__(cls)
        twin._home, twin._papers = source._home, list(source._papers)
        cls._by_floor[floor] = twin
        return True

    @classmethod
    def floors(cls):
        return sorted(cls._by_floor)

    @classmethod
    def made(cls):
        return cls._made

    @staticmethod
    def _is_floor(floor):
        return 1 <= floor <= 30

    def home(self):
        return self._home

    def add(self, paper):
        self._papers.append(paper)

    def print_next(self):
        return self._papers.pop(0) if self._papers else "-"

    def waiting(self):
        return len(self._papers)


# ---- The program around your classes. ----
def main():
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "floors":
            floors = Printer.floors()
            print(" ".join(map(str, floors)) or "-")
            floors.clear()
        elif name == "made":
            print(Printer.made())
        elif name == "share":
            print("yes" if Printer.share(int(a[0]), int(a[1])) else "no")
        else:
            printer = Printer.for_floor(int(a[0]))
            second = Printer.for_floor(int(a[1])) if name == "same" else printer
            if printer is None or second is None:
                print("no-floor")
            elif name == "same":
                print("yes" if printer is second else "no")
            elif name == "add":
                printer.add(a[1])
            elif name == "next":
                print(printer.print_next())
            else:
                print(printer.waiting() if name == "waiting" else printer.home())


main()
