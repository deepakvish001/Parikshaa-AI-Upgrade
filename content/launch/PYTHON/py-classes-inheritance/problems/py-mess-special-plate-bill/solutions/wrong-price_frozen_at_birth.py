import sys


class Plate:
    base = 40

    def __init__(self, name):
        self.name = name
        self.served = 0

    def cost(self):
        return Plate.base

    def label(self):
        return self.name

    def serve(self):
        self.served += 1
        return self.cost()


class SpecialPlate(Plate):
    def __init__(self, name, extra):
        super().__init__(name)
        self.extra = extra
        self.price = Plate.base + extra

    def cost(self):
        return self.price

    def label(self):
        return super().label() + "+"


class FeastPlate(SpecialPlate):
    def __init__(self, name, extra, sweet):
        super().__init__(name, extra)
        self.sweet = sweet

    def cost(self):
        return super().cost() + self.sweet

    def label(self):
        return super().label() + "!"


def make(words):
    if words[0] == "p":
        return Plate(words[1])
    if words[0] == "s":
        return SpecialPlate(words[1], int(words[2]))
    return FeastPlate(words[1], int(words[2]), int(words[3]))


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    plates = [make(data[1 + k].split()) for k in range(n)]
    for k in range(q):
        words = data[1 + n + k].split()
        if words[0] == "base":
            Plate.base = int(words[1])
        elif words[0] == "specials":
            print(sum(isinstance(p, SpecialPlate) for p in plates))
        elif words[0] == "serve":
            print(plates[int(words[1]) - 1].serve())
        else:
            p = plates[int(words[1]) - 1]
            print(p.label(), p.cost(), p.served)


main()
