class Packable:
    def weight(self):
        raise NotImplementedError


class Item(Packable):
    def __init__(self, grams):
        self._grams = grams

    def weight(self):
        return self._grams


class Box(Packable):
    def __init__(self, grams):
        self._grams = grams
        self._things = []

    def put(self, thing):
        self._things.append(thing)

    def weight(self):
        return self._grams + sum(t.weight() for t in self._things if isinstance(t, (Item, Box)))


# ---- The program around your classes. ----
class Bottle(Packable):
    def __init__(self, grams):
        self.grams = grams

    def pour(self, grams):
        self.grams += grams

    def weight(self):
        return self.grams


def main():
    things = {}
    for _ in range(int(input())):
        name, key, *rest = input().split()
        if name == "item":
            things[key] = Item(int(rest[0]))
        elif name == "box":
            things[key] = Box(int(rest[0]))
        elif name == "bottle":
            things[key] = Bottle(int(rest[0]))
        elif name == "pour":
            things[key].pour(int(rest[0]))
        elif name == "put":
            things[rest[0]].put(things[key])
        else:
            print(things[key].weight())


main()
