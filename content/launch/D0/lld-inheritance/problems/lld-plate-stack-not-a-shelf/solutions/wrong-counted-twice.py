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
        self._shelf = Shelf()
        self._limit = limit
        self._pushed = 0

    def push(self, plate):
        if self.room() == 0:
            return False
        self._shelf.add(plate)
        self._pushed += 1
        return True

    def push_all(self, plates):
        if len(plates) > self.room():
            return False
        self._pushed += len(plates)
        for plate in plates:
            self.push(plate)
        return True

    def pop(self):
        return self._shelf.remove_at(self.size() - 1) if self.size() else 0

    def top(self):
        return self._shelf.get(self.size() - 1) if self.size() else 0

    def size(self):
        return self._shelf.size()

    def room(self):
        return self._limit - self.size()

    def pushed(self):
        return self._pushed

    def from_top(self):
        return [self._shelf.get(i) for i in range(self.size() - 1, -1, -1)]

    def move_to(self, other, count):
        if count > self.size() or count > other.room():
            return False
        for _ in range(count):
            other.push(self.pop())
        return True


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
