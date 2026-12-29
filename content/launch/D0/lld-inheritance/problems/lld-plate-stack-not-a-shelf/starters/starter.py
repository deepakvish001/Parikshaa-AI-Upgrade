class Shelf:
    def __init__(self):
        self._plates = []

    def add(self, plate):
        self._plates.append(plate)

    def insert_at(self, index, plate):
        self._plates.insert(index, plate)

    def remove_at(self, index):
        return self._plates.pop(index)

    def get(self, index):
        return self._plates[index]

    def size(self):
        return len(self._plates)


class PlateStack:
    def __init__(self, limit):
        pass  # TODO

    def push(self, plate):
        return False

    def push_all(self, plates):
        return False

    def pop(self):
        return 0

    def top(self):
        return 0

    def size(self):
        return 0

    def room(self):
        return 0

    def pushed(self):
        return 0

    def from_top(self):
        return []

    def move_to(self, other, count):
        return False


# ---- The program around your classes. ----
def sneak(thing, plate):
    if not isinstance(thing, (Shelf, list)):
        return "closed"
    thing.insert_at(0, plate) if isinstance(thing, Shelf) else thing.insert(0, plate)
    return "got in"


def main():
    piles = {}
    for _ in range(int(input())):
        word, name, *rest = input().split()
        if word == "new":
            piles[name] = PlateStack(int(rest[0]))
            continue
        pile = piles[name]
        if word == "push":
            print("yes" if pile.push(int(rest[0])) else "no")
        elif word == "many":
            print("yes" if pile.push_all([int(x) for x in rest[1:]]) else "no")
        elif word == "move":
            print("yes" if pile.move_to(piles[rest[0]], int(rest[1])) else "no")
        elif word == "show":
            got = pile.from_top()
            print(*(got or ["-"]))
            got.clear()
        elif word == "sneak":
            print(sneak(pile, int(rest[0])))
        else:
            print(getattr(pile, word)())


main()
