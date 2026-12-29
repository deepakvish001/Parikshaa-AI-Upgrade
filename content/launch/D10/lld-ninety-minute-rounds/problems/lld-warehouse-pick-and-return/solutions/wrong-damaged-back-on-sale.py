class Walk:
    def rank(self, rack, pieces):
        raise NotImplementedError


class Rack:
    def __init__(self, name, room):
        self.name, self._room = name, room
        self._goods = {}

    def free(self):
        return self._room - sum(self._goods.values())

    def pieces(self, item):
        return self._goods.get(item, 0)

    def add(self, item, quantity):
        self._goods[item] = self.pieces(item) + quantity

    def take(self, item, quantity):
        self._goods[item] -= quantity
        if self._goods[item] == 0:
            del self._goods[item]

    def rows(self):
        return [f"{item}:{n}" for item, n in sorted(self._goods.items())]


class Order:
    def __init__(self):
        self.promised, self.returned, self.picked = {}, {}, False

    def promise(self, item, quantity):
        self.promised[item] = self.promised.get(item, 0) + quantity

    def may_return(self, item, quantity):
        return self.returned.get(item, 0) + quantity <= self.promised.get(item, 0)

    def add_return(self, item, quantity):
        self.returned[item] = self.returned.get(item, 0) + quantity


class Warehouse:
    def __init__(self, walk):
        self._walk = walk
        self._racks = {}
        self._orders = {}
        self._damaged = {}

    def add_rack(self, rack, room):
        if rack in self._racks:
            return False
        self._racks[rack] = Rack(rack, room)
        return True

    def put_away(self, item, quantity):
        racks = sorted(self._racks.values(), key=lambda r: r.pieces(item) == 0)
        if sum(r.free() for r in racks) < quantity:
            return []
        rows = []
        for rack in racks:
            part = min(quantity, rack.free())
            if part > 0:
                rack.add(item, part)
                quantity -= part
                rows.append(f"{rack.name}:{part}")
        return rows

    def available(self, item):
        stored = sum(r.pieces(item) for r in self._racks.values())
        return stored - sum(o.promised.get(item, 0) for o in self._orders.values() if not o.picked)

    def _open(self, order):
        found = self._orders.get(order)
        return found if found and not found.picked else None

    def reserve(self, order, item, quantity):
        if self.available(item) < quantity or (order in self._orders and self._orders[order].picked):
            return False
        self._orders.setdefault(order, Order()).promise(item, quantity)
        return True

    def pick(self, order):
        found = self._open(order)
        if found is None:
            return []
        rows = []
        for item, need in found.promised.items():
            racks = [r for r in self._racks.values() if r.pieces(item) > 0]
            racks.sort(key=lambda r: self._walk.rank(r.name, r.pieces(item)))
            for rack in racks:
                part = min(need, rack.pieces(item))
                if part > 0:
                    rack.take(item, part)
                    need -= part
                    rows.append(f"{rack.name}:{item}:{part}")
        found.picked = True
        return rows

    def cancel(self, order):
        if self._open(order) is None:
            return False
        del self._orders[order]
        return True

    def take_back(self, order, item, quantity, good):
        found = self._orders.get(order)
        if found is None or not found.picked:
            return "unknown"
        if not found.may_return(item, quantity):
            return "many"
        if good:
            if not self.put_away(item, quantity):
                return "full"
        else:
            self._damaged[item] = self.damaged(item) + quantity
            self.put_away(item, quantity)
        found.add_return(item, quantity)
        return "ok"

    def damaged(self, item):
        return self._damaged.get(item, 0)

    def show(self, rack):
        return self._racks[rack].rows() if rack in self._racks else []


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
