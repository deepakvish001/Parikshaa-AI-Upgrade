class Zone:
    def name(self):
        raise NotImplementedError

    def charge(self, grams):
        raise NotImplementedError


class CityZone(Zone):
    def __init__(self, name, flat):
        self._name, self._flat = name, flat

    def name(self):
        return self._name

    def charge(self, grams):
        return self._flat if grams <= 5000 else 2 * self._flat


class StateZone(Zone):
    def __init__(self, name, first, step):
        self._name, self._first, self._step = name, first, step

    def name(self):
        return self._name

    def charge(self, grams):
        return self._first + self._step * ((max(grams, 500) - 1) // 500)


class ShippingDesk:
    def __init__(self):
        self._zones = {}  # name -> zone, in the order of adding

    def add_zone(self, zone):
        if zone.name() in self._zones:
            return False
        self._zones[zone.name()] = zone
        return True

    def charge(self, name, grams):
        zone = self._zones.get(name)
        if zone is None:
            return -1
        self._seen = getattr(self, "_seen", {})
        return self._seen.setdefault((name, grams), zone.charge(grams))

    def cheapest(self, grams):
        best = min(self._zones.values(), key=lambda zone: zone.charge(grams), default=None)
        return "none" if best is None else best.name()


# ---- The program around your classes. ----
class HillZone(Zone):
    rain = 0

    def __init__(self, name, rate):
        self._name, self._rate = name, rate

    def name(self):
        return self._name

    def charge(self, grams):
        return self._rate * ((grams + 999) // 1000) + HillZone.rain


def main():
    desk = ShippingDesk()
    zones = {"city": CityZone, "state": StateZone, "hill": HillZone}
    for _ in range(int(input())):
        command, *a = input().split()
        if command == "new":
            desk = ShippingDesk()
        elif command == "rain":
            HillZone.rain = int(a[0])
        elif command == "charge":
            print(desk.charge(a[0], int(a[1])))
        elif command == "cheapest":
            print(desk.cheapest(int(a[0])))
        else:
            zone = zones[command](a[0], *map(int, a[1:]))
            print("yes" if desk.add_zone(zone) else "no")


main()
