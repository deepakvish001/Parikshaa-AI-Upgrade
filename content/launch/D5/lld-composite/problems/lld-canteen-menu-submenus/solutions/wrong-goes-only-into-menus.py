class Entry:
    def name(self):
        raise NotImplementedError

    def lines(self, depth):
        raise NotImplementedError

    def find(self, path):
        raise NotImplementedError


class Dish(Entry):
    def __init__(self, name, price):
        self._name, self._price = name, price

    def name(self):
        return self._name

    def lines(self, depth):
        return ["." * depth + f"{self._name} {self._price}"]

    def find(self, path):
        return None if path else self


class Menu(Entry):
    def __init__(self, name):
        self._name = name
        self._entries = []

    def add(self, entry):
        if any(e.name() == entry.name() for e in self._entries):
            return False
        self._entries.append(entry)
        return True

    def name(self):
        return self._name

    def lines(self, depth):
        out = ["." * depth + self._name]
        for e in self._entries:
            out += e.lines(depth + 1)
        return out

    def find(self, path):
        if not path:
            return self
        for e in self._entries:
            if e.name() == path[0]:
                if len(path) == 1:
                    return e
                return e.find(path[1:]) if isinstance(e, Menu) else None
        return None


# ---- The program around your classes. ----
class Combo(Entry):
    def __init__(self, name, price, free):
        self._name, self._price, self._free = name, price, Dish(free, 0)

    def name(self):
        return self._name

    def lines(self, depth):
        dots = "." * depth
        return [f"{dots}{self._name} {self._price}", f"{dots}with {self._free.name()}"]

    def find(self, path):
        if not path:
            return self
        return self._free if path == [self._free.name()] else None


def main():
    root = Menu("canteen")
    for _ in range(int(input())):
        name, where, *rest = input().split()
        path = [] if where == "-" else where.split("/")
        spot = root.find(path)
        if name == "show":
            if spot is None:
                print("nowhere")
            else:
                print("at", "/".join(path) or "-")
                print("\n".join(spot.lines(0)))
        elif not isinstance(spot, Menu):
            print("nowhere")
        else:
            if name == "menu":
                entry = Menu(rest[0])
            elif name == "dish":
                entry = Dish(rest[0], int(rest[1]))
            else:
                entry = Combo(rest[0], int(rest[1]), rest[2])
            print("added" if spot.add(entry) else "taken")


main()
