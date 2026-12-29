class WaterTank:
    def __init__(self, capacity):
        pass  # TODO

    def fill(self, litres):
        return 0

    def drain(self, litres):
        return 0

    def level(self):
        return 0

    def space(self):
        return 0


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
