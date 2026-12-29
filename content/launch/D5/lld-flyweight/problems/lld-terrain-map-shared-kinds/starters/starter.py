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
    def define(self, name, symbol, cost):
        return False  # TODO

    def derive(self, name, from_name):
        return False

    def get(self, name):
        return None


class TerrainMap:
    def __init__(self, kinds, rows, cols, name):
        pass

    def set(self, row, col, name):
        return False

    def row(self, number):
        return ""

    def cost(self, row, col):
        return 0

    def total(self):
        return 0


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
