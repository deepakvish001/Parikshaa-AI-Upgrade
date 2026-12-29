class Packable:
    def weight(self):
        raise NotImplementedError


class Item(Packable):
    def __init__(self, grams):
        pass  # TODO

    def weight(self):
        return 0


class Box(Packable):
    def __init__(self, grams):
        pass

    def put(self, thing):
        pass

    def weight(self):
        return 0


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
