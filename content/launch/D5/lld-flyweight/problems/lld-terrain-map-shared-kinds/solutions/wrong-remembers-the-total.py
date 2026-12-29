class TileKind:
    def __init__(self, name, symbol, cost):
        self.name, self._symbol, self._cost = name, symbol, cost

    def symbol(self):
        return self._symbol

    def cost(self):
        return self._cost

    def change(self, symbol, cost):
        self._symbol, self._cost = symbol, cost


class Kinds:
    def __init__(self):
        self._kinds = {}

    def define(self, name, symbol, cost):
        if name in self._kinds:
            self._kinds[name].change(symbol, cost)
            return False
        self._kinds[name] = TileKind(name, symbol, cost)
        return True

    def derive(self, name, from_name):
        source = self._kinds.get(from_name)
        if source is None or name in self._kinds:
            return False
        self._kinds[name] = TileKind(name, source.symbol(), source.cost())
        return True

    def get(self, name):
        return self._kinds.get(name)


class TerrainMap:
    def __init__(self, kinds, rows, cols, name):
        self._kinds = kinds
        start = kinds.get(name)
        self._tiles = [[start] * cols for _ in range(rows)]

    def set(self, row, col, name):
        kind = self._kinds.get(name)
        inside = 1 <= row <= len(self._tiles) and 1 <= col <= len(self._tiles[0])
        if kind is None or not inside:
            return False
        self._tiles[row - 1][col - 1] = kind
        self._sum = None
        return True

    def row(self, number):
        return "".join(kind.symbol() for kind in self._tiles[number - 1])

    def cost(self, row, col):
        return self._tiles[row - 1][col - 1].cost()

    def total(self):
        if getattr(self, "_sum", None) is None:
            self._sum = sum(kind.cost() for line in self._tiles for kind in line)
        return self._sum


# ---- The program around your classes. ----
def main():
    kinds = Kinds()
    maps = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "define":
            print("new" if kinds.define(a[0], a[1], int(a[2])) else "changed")
        elif name == "derive":
            print("yes" if kinds.derive(a[0], a[1]) else "no")
        elif name == "tax":
            kind = kinds.get(a[0])
            if kind:
                kind.change(kind.symbol(), kind.cost() + int(a[1]))
            print(kind.cost() if kind else "unknown")
        elif name == "map":
            maps[a[0]] = TerrainMap(kinds, int(a[1]), int(a[2]), a[3])
        elif name == "set":
            print("yes" if maps[a[0]].set(int(a[1]), int(a[2]), a[3]) else "no")
        elif name == "row":
            print(maps[a[0]].row(int(a[1])))
        elif name == "cost":
            print(maps[a[0]].cost(int(a[1]), int(a[2])))
        else:
            print(maps[a[0]].total())


main()
