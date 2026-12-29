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
        self._name = name
        self._fuel = fuel
        self._tower = tower
        self._state = "flying"

    def name(self):
        return self._name

    def need(self):
        return max(0, 100 - self._fuel)

    def on_cleared(self):
        self._state = "runway"

    def burn(self, minutes):
        self._fuel = max(0, self._fuel - minutes)

    def land(self):
        answer = self._tower.request(self)
        if answer == "wait":
            self._state = "waiting"
        return answer

    def leave(self):
        gone = self._tower.release(self._name)
        if gone:
            self._state = "parked"
        return gone

    def divert(self):
        gone = self._tower.cancel(self._name)
        if gone:
            self._state = "flying"
        return gone

    def state(self):
        return self._state


class ControlTower(Tower):
    def __init__(self):
        self._runway = None
        self._line = []

    def request(self, aircraft):
        if aircraft is self._runway or aircraft in self._line:
            return "again"
        place = len(self._line)
        while place > 0 and self._line[place - 1].need() < aircraft.need():
            place -= 1
        self._line.insert(place, aircraft)
        if self._runway is not None:
            return "wait"
        self._give_runway()
        return "cleared"

    def release(self, name):
        if self.on_runway() != name:
            return False
        self._runway = None
        self._give_runway()
        return True

    def cancel(self, name):
        for aircraft in self._line:
            if aircraft.name() == name:
                self._line.remove(aircraft)
                return True
        return False

    def on_runway(self):
        return self._runway.name() if self._runway else ""

    def waiting(self):
        return [a.name() for a in self._in_order()]

    def _in_order(self):
        return list(self._line)

    def _give_runway(self):
        if self._line:
            chosen = self._in_order()[0]
            self._line.remove(chosen)
            self._runway = chosen
            chosen.on_cleared()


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
