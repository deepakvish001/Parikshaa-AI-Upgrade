class Carrier:
    def capacity(self):
        raise NotImplementedError

    def load(self, kg):
        raise NotImplementedError

    def travel(self, km):
        raise NotImplementedError

    def unload(self):
        raise NotImplementedError


# TODO: write the carriers Truck, Boat and Plane, each a Carrier


class Dispatch:
    def create_carrier(self):
        raise NotImplementedError

    def send(self, kg, km):
        return 0

    def orders(self):
        return 0

    def spent(self):
        return 0


class RoadDispatch(Dispatch):
    def create_carrier(self):
        return None


class WaterDispatch(Dispatch):
    def create_carrier(self):
        return None


class AirDispatch(Dispatch):
    def create_carrier(self):
        return None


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
