class WaterTank:
    def __init__(self, capacity):
        self._capacity = capacity
        WaterTank._level = 0

    def fill(self, litres):
        moved = min(litres, self.space())
        WaterTank._level += moved
        return moved

    def drain(self, litres):
        moved = min(litres, self._level)
        WaterTank._level -= moved
        return moved

    def level(self):
        return self._level

    def space(self):
        return self._capacity - self._level


# ---- The program around your classes. ----
def pour(source, target, litres):
    taken = source.drain(litres)
    moved = target.fill(taken)
    source.fill(taken - moved)
    return moved


def main():
    tanks = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "tank":
            tanks[a[0]] = WaterTank(int(a[1]))
        elif name == "fill":
            print(tanks[a[0]].fill(int(a[1])))
        elif name == "drain":
            print(tanks[a[0]].drain(int(a[1])))
        elif name == "pour":
            print(pour(tanks[a[0]], tanks[a[1]], int(a[2])))
        elif name == "level":
            print(tanks[a[0]].level())
        else:
            print(tanks[a[0]].space())


main()
