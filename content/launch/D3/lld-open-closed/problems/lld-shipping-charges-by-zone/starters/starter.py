class Zone:
    def name(self):
        raise NotImplementedError

    def charge(self, grams):
        raise NotImplementedError


class CityZone(Zone):
    def __init__(self, name, flat):
        pass  # TODO

    def name(self):
        return ""

    def charge(self, grams):
        return 0


class StateZone(Zone):
    def __init__(self, name, first, step):
        pass

    def name(self):
        return ""

    def charge(self, grams):
        return 0


class ShippingDesk:
    def add_zone(self, zone):
        return False  # there is no place for it yet

    def charge(self, name, grams):
        if name == "city":
            return 40 if grams <= 5000 else 80
        if name == "state":
            return 60 + 25 * ((max(grams, 500) - 1) // 500)
        return -1

    def cheapest(self, grams):
        return "city" if self.charge("city", grams) <= self.charge("state", grams) else "state"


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
