class Matcher:
    def __init__(self, reach, wait, fresh):
        self.reach, self.wait, self.fresh = reach, wait, fresh
        self.place = {}    # driver -> (x, y, when)
        self.cells = {}    # (column, row) -> the drivers standing there
        self.pickup = {}   # ride -> (x, y)
        self.asked = {}    # ride -> every driver it was offered to
        self.open = {}     # ride -> the driver who has its open offer
        self.engaged = set()   # drivers with an open offer or a rider
        self.riding = set()    # drivers with a rider
        self.made = {}     # second -> the offers made in it

    def cell(self, x, y):
        return x // self.reach, y // self.reach

    def at(self, now, driver, x, y):
        if driver in self.place:
            old = self.place[driver]
            self.cells[self.cell(old[0], old[1])].discard(driver)
        self.place[driver] = (x, y, now)
        self.cells.setdefault(self.cell(x, y), set()).add(driver)

    def nearest(self, now, ride):
        """The one search: nine cells hold everyone within reach."""
        px, py = self.pickup[ride]
        column, row = self.cell(px, py)
        best = None
        for c in range(column - 1, column + 2):
            for r in range(row - 1, row + 2):
                for driver in self.cells.get((c, r), ()):
                    if driver in self.engaged or driver in self.asked[ride]:
                        continue
                    x, y, when = self.place[driver]
                    gap = (x - px) ** 2 + (y - py) ** 2
                    if gap > self.reach ** 2 or now - when > self.fresh:
                        continue
                    if best is None or (gap, driver) < best:
                        best = (gap, driver)
        return best[1] if best else None

    def offer(self, now, ride):
        driver = self.nearest(now, ride)
        if driver is not None:
            self.open[ride] = driver
            self.engaged.add(driver)
            self.asked[ride].add(driver)
            self.made.setdefault(now, []).append((ride, driver))
        return (ride, driver)

    def end(self, ride):
        self.engaged.discard(self.open.pop(ride))

    def ask(self, now, ride, x, y):
        self.pickup[ride] = (x, y)
        self.asked[ride] = set()
        return [self.offer(now, ride)]

    def yes(self, now, driver, ride):
        if ride not in self.open or driver not in self.asked[ride] or driver in self.riding:
            return False
        self.end(ride)
        self.engaged.add(driver)
        self.riding.add(driver)
        return True

    def no(self, now, driver, ride):
        if self.open.get(ride) != driver:
            return []
        self.end(ride)
        return [self.offer(now, ride)]

    def done(self, now, driver):
        if driver in self.riding:
            self.riding.discard(driver)
            self.engaged.discard(driver)

    def tick(self, now):
        made = self.made.pop(now - self.wait, [])
        ended = sorted(ride for ride, driver in made if self.open.get(ride) == driver)
        for ride in ended:
            self.end(ride)
        return [self.offer(now, ride) for ride in ended]


# ---- The program around your class. ----
def show(now, offers):
    for ride, driver in offers:
        print(now, ride, "nobody" if driver is None else f"offered {driver}")


def main():
    q = int(input())
    matcher = Matcher(*[int(v) for v in input().split()])
    clock = -1
    for _ in range(q - 1):
        word, *rest = input().split()
        now, *rest = [int(v) for v in rest]
        while clock < now:
            clock += 1
            show(clock, matcher.tick(clock))
        if word == "at":
            matcher.at(now, *rest)
        elif word == "ask":
            show(now, matcher.ask(now, *rest))
        elif word == "no":
            show(now, matcher.no(now, *rest))
        elif word == "done":
            matcher.done(now, *rest)
        else:
            driver, ride = rest
            print(now, ride, "taken" if matcher.yes(now, driver, ride) else "late", driver)


main()
