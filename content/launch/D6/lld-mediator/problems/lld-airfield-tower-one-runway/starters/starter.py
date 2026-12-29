class Aircraft:
    def name(self):
        raise NotImplementedError

    def need(self):
        raise NotImplementedError

    def on_cleared(self):
        raise NotImplementedError


class Tower:
    def request(self, aircraft):
        raise NotImplementedError

    def release(self, name):
        raise NotImplementedError

    def cancel(self, name):
        raise NotImplementedError


class Plane(Aircraft):
    def __init__(self, name, fuel, tower):
        pass  # TODO

    def name(self):
        return ""

    def need(self):
        return 0

    def on_cleared(self):
        pass

    def burn(self, minutes):
        pass

    def land(self):
        return ""

    def leave(self):
        return False

    def divert(self):
        return False

    def state(self):
        return ""


class ControlTower(Tower):
    def request(self, aircraft):
        return ""

    def release(self, name):
        return False

    def cancel(self, name):
        return False

    def on_runway(self):
        return ""

    def waiting(self):
        return []


# ---- The program around your classes. ----
class Drone(Aircraft):
    def __init__(self, name, need, tower):
        self._name, self.level, self.tower = name, need, tower

    def name(self):
        return self._name

    def need(self):
        return self.level

    def on_cleared(self):
        print(self._name, "in and out")
        self.tower.release(self._name)


def main():
    towers = {"north": ControlTower(), "south": ControlTower()}
    fleet = {}
    for _ in range(int(input())):
        c, name, *a = input().split()
        x = fleet.get(name)
        if c in ("plane", "drone"):
            fleet[name] = (Plane if c == "plane" else Drone)(name, int(a[0]), towers[a[1]])
        elif c == "land":
            print(x.land() if isinstance(x, Plane) else x.tower.request(x))
        elif c == "divert":
            print("yes" if (x.divert() if isinstance(x, Plane) else x.tower.cancel(name)) else "no")
        elif c == "leave":
            print("yes" if x.leave() else "no")
        elif c == "burn":
            x.burn(int(a[0]))
        elif c == "raise":
            x.level = int(a[0])
        elif c == "state":
            print(x.state())
        else:
            tower = towers[name]
            print(tower.on_runway() or "-", "|", " ".join(tower.waiting()) or "-")


main()
