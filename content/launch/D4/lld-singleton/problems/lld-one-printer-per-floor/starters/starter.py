class Printer:
    @classmethod
    def for_floor(cls, floor):
        return cls()  # TODO

    @classmethod
    def share(cls, floor, other):
        return False

    @classmethod
    def floors(cls):
        return []

    @classmethod
    def made(cls):
        return 0

    def home(self):
        return 0

    def add(self, paper):
        pass

    def print_next(self):
        return ""

    def waiting(self):
        return 0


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
