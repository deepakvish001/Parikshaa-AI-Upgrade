from abc import ABC, abstractmethod


class Tile(ABC):
    @abstractmethod
    def area(self):
        """The area of one tile in square centimetres."""


class SquareTile(Tile):
    def __init__(self, side):
        pass  # TODO

    def area(self):
        return 0


class RectTile(Tile):
    def __init__(self, length, width):
        pass

    def area(self):
        return 0


class Estimate:
    def add(self, tile, count):
        pass

    def total_area(self):
        return 0

    def cost(self, price):
        return 0


# ---- The program around your classes. ----
class CornerTile(Tile):
    def __init__(self, side, cut):
        self.side, self.cut = side, cut

    def area(self):
        return self.side * self.side - self.cut * self.cut


def main():
    estimate = Estimate()
    for _ in range(int(input())):
        name, *rest = input().split()
        a = [int(x) for x in rest]
        if name == "new":
            estimate = Estimate()
        elif name == "square":
            estimate.add(SquareTile(a[0]), a[1])
        elif name == "rect":
            estimate.add(RectTile(a[0], a[1]), a[2])
        elif name == "corner":
            estimate.add(CornerTile(a[0], a[1]), a[2])
        else:
            print(estimate.total_area() if name == "area" else estimate.cost(a[0]))


main()
