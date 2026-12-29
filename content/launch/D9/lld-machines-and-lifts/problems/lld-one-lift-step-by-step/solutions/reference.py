class Panel:
    def opened(self, lift, floor):
        raise NotImplementedError


class Lift:
    def __init__(self, top, start):
        self._top, self._floor = top, start
        self._direction = "none"
        self._open = {}  # floor -> the kinds of request open there
        self._panels = []

    def floor(self):
        return self._floor

    def direction(self):
        return self._direction

    def waiting(self):
        return sorted(self._open)

    def add_panel(self, panel):
        self._panels.append(panel)

    def press(self, floor):
        return self._add(floor, "inside")

    def call(self, floor, direction):
        last = self._top if direction == "up" else 0
        return floor != last and self._add(floor, direction)

    def step(self):
        if not self._open:
            self._direction = "none"
            return "idle"
        here = self._open.get(self._floor, set())
        ahead = self._something_ahead()
        served = {"inside", self._direction} if ahead else {"inside", "up", "down"}
        if here & served:
            self._stop(here - served)
            return "open"
        if not ahead:
            self._turn_to_nearest()
        self._floor += 1 if self._direction == "up" else -1
        return self._direction

    def _add(self, floor, kind):
        if not 0 <= floor <= self._top:
            return False
        self._open.setdefault(floor, set()).add(kind)
        return True

    def _something_ahead(self):
        if self._direction == "up":
            return max(self._open) > self._floor
        return self._direction == "down" and min(self._open) < self._floor

    def _turn_to_nearest(self):
        nearest = min(self._open, key=lambda f: (abs(f - self._floor), -f))
        self._direction = "up" if nearest > self._floor else "down"

    def _stop(self, left):
        del self._open[self._floor]
        if left:
            self._open[self._floor] = left
        for panel in self._panels:
            panel.opened(self, self._floor)


# ---- The program around your classes. ----
class Board(Panel):
    def __init__(self, name):
        self.name = name

    def opened(self, lift, floor):
        print(self.name, floor)


class Robot(Panel):
    def __init__(self, start, to):
        self.start, self.to = start, to

    def opened(self, lift, floor):
        if floor == self.start:
            lift.press(self.to)


def main():
    lifts = []
    lift = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            lift = Lift(int(a[0]), int(a[1]))
            lifts.append(lift)
        elif name == "use":
            lift = lifts[int(a[0]) - 1]
        elif name == "press":
            print("yes" if lift.press(int(a[0])) else "no")
        elif name == "call":
            print("yes" if lift.call(int(a[0]), a[1]) else "no")
        elif name == "board":
            lift.add_panel(Board(a[0]))
        elif name == "robot":
            lift.add_panel(Robot(int(a[0]), int(a[1])))
        elif name == "step":
            word = lift.step()
            print(word, lift.floor())
        elif name == "waiting":
            floors = lift.waiting()
            print(*floors or ["-"])
            floors.clear()
        else:
            for _ in range(int(a[0]) if name == "go" else 0):
                lift.step()
            print(lift.floor(), lift.direction())


main()
