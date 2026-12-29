class Carrier:
    def capacity(self):
        raise NotImplementedError

    def load(self, kg):
        raise NotImplementedError

    def travel(self, km):
        raise NotImplementedError

    def unload(self):
        raise NotImplementedError


class Truck(Carrier):
    def capacity(self):
        return 1000

    def load(self, kg):
        pass

    def travel(self, km):
        return 20 * km

    def unload(self):
        pass


class Boat(Carrier):
    def capacity(self):
        return 3000

    def load(self, kg):
        pass

    def travel(self, km):
        return 300 + 8 * km

    def unload(self):
        pass


class Plane(Carrier):
    def __init__(self):
        self._on_board = 0

    def capacity(self):
        return 400

    def load(self, kg):
        self._on_board += kg

    def travel(self, km):
        return 15 * km + 2 * self._on_board

    def unload(self):
        self._on_board = 0


class Dispatch:
    PAPER = 50

    def __init__(self):
        self._orders = 0
        self._spent = 0

    def create_carrier(self):
        raise NotImplementedError

    def send(self, kg, km):
        if kg == 0:
            return -1
        if isinstance(self, WaterDispatch):
            carrier = Boat()
        elif isinstance(self, AirDispatch):
            carrier = Plane()
        else:
            carrier = Truck()
        cost = self.PAPER
        while kg > 0:
            part = min(kg, carrier.capacity())
            carrier.load(part)
            cost += carrier.travel(km)
            carrier.unload()
            kg -= part
        self._orders += 1
        self._spent += cost
        return cost

    def orders(self):
        return self._orders

    def spent(self):
        return self._spent


class RoadDispatch(Dispatch):
    def create_carrier(self):
        return Truck()


class WaterDispatch(Dispatch):
    def create_carrier(self):
        return Boat()


class AirDispatch(Dispatch):
    def create_carrier(self):
        return Plane()


# ---- The program around your classes. ----
log = []


class Drone(Carrier):
    def capacity(self):
        return 500

    def load(self, kg):
        log.append(f"load-{kg}")

    def travel(self, km):
        log.append(f"go-{km}")
        return km

    def unload(self):
        log.append("unload")


class DroneDispatch(Dispatch):
    def create_carrier(self):
        log.append("make")
        return Drone()


def main():
    ways = {"road": RoadDispatch(), "water": WaterDispatch(), "air": AirDispatch(), "drone": DroneDispatch()}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "send":
            cost = ways[a[0]].send(int(a[1]), int(a[2]))
            print("refused" if cost == -1 else cost)
        elif name == "log":
            print(" ".join(log) or "-")
            log.clear()
        else:
            print(ways[a[0]].orders() if name == "orders" else ways[a[0]].spent())


main()
