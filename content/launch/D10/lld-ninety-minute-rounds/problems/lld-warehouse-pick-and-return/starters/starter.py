class Walk:
    def rank(self, rack, pieces):
        raise NotImplementedError


class Warehouse:
    def __init__(self, walk):
        pass  # TODO

    def add_rack(self, rack, room):
        return False

    def put_away(self, item, quantity):
        return []

    def available(self, item):
        return 0

    def reserve(self, order, item, quantity):
        return False

    def pick(self, order):
        return []

    def cancel(self, order):
        return False

    def take_back(self, order, item, quantity, good):
        return ""

    def damaged(self, item):
        return 0

    def show(self, rack):
        return []


# ---- The program around your classes. ----
class Nearest(Walk):
    def __init__(self, steps):
        self.steps = steps

    def rank(self, rack, pieces):
        return self.steps[rack]


class Fullest(Walk):
    def rank(self, rack, pieces):
        return -pieces


class Emptiest(Walk):
    def rank(self, rack, pieces):
        return pieces


def main():
    house, steps = None, {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "house":
            steps = {}
            house = Warehouse(Nearest(steps) if a[0] == "nearest" else Fullest() if a[0] == "fullest" else Emptiest())
            continue
        if name == "rack":
            r = house.add_rack(a[0], int(a[1]))
            if r:
                steps[a[0]] = int(a[2])
        elif name == "put":
            r = house.put_away(a[0], int(a[1]))
        elif name == "available":
            r = house.available(a[0])
        elif name == "damaged":
            r = house.damaged(a[0])
        elif name == "show":
            r = house.show(a[0])
        elif name == "reserve":
            r = house.reserve(a[0], a[1], int(a[2]))
        elif name == "pick":
            r = house.pick(a[0])
        elif name == "cancel":
            r = house.cancel(a[0])
        else:
            r = house.take_back(a[0], a[1], int(a[2]), a[3] == "good")
        if isinstance(r, list):
            print(" ".join(r) or "-")
            r.clear()
        else:
            print(("yes" if r else "no") if isinstance(r, bool) else r)


main()
