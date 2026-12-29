class Movable:
    def move_on(self):
        raise NotImplementedError

    def place(self):
        raise NotImplementedError


class Parcel(Movable):
    def __init__(self, route):
        self._route = list(route)
        self._position = 0
        self._label = False
        self._closed = False

    def stick_label(self):
        self._label = True

    def close(self):
        self._closed = self._label
        return self._closed

    def open(self):
        self._closed = False

    def move_on(self):
        if not self._closed or self._position + 1 == len(self._route):
            return False
        self._position += 1
        return True

    def place(self):
        return self._route[self._position]


class Desk:
    def __init__(self):
        self._items = {}
        self._moved = 0

    def take(self, name, item):
        if name in self._items:
            return False
        self._items[name] = item
        return True

    def send(self, name):
        if name not in self._items or not self._items[name].move_on():
            return False
        self._moved += 1
        if isinstance(self._items[name], Parcel) and self.where(name) == "customs":
            self._items[name].open()
        return True

    def send_all(self):
        names = [name for name, item in self._items.items() if item.move_on()]
        self._moved += len(names)
        return names

    def moved(self):
        return self._moved

    def where(self, name):
        return self._items[name].place() if name in self._items else "unknown"


# ---- The program around your classes. ----
class Envelope(Movable):
    def __init__(self, route):
        self.route, self.told = route, 0

    def move_on(self):
        self.told += 1
        return self.told % 2 == 0 and self.told // 2 < len(self.route)

    def place(self):
        return self.route[min(self.told // 2, len(self.route) - 1)]


def main():
    desk, parcels, routes = Desk(), {}, {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name in ("parcel", "envelope"):
            route = a[1:]
            item = Parcel(route) if name == "parcel" else Envelope(route)
            taken = desk.take(a[0], item)
            if taken and name == "parcel":
                parcels[a[0]], routes[a[0]] = item, route
            print("yes" if taken else "no")
        elif name == "extend":
            routes[a[0]].append(a[1])
        elif name == "stick":
            parcels[a[0]].stick_label()
        elif name == "close":
            print("yes" if parcels[a[0]].close() else "no")
        elif name == "open":
            parcels[a[0]].open()
        elif name == "send":
            print("yes" if desk.send(a[0]) else "no")
        elif name == "all":
            print(" ".join(desk.send_all()) or "-")
        else:
            print(desk.moved() if name == "moved" else desk.where(a[0]))


main()
