class MatchRule:
    def score(self, distance, trips):
        raise NotImplementedError


class Cab:
    def __init__(self, name, x, y):
        self.name, self.x, self.y = name, x, y
        self.trips = 0
        self.free = True

    def distance(self, x, y):
        return abs(self.x - x) + abs(self.y - y)

    def stand_at(self, x, y):
        self.x, self.y = x, y


class Trip:
    def __init__(self, rider, x, y):
        self.rider, self.x, self.y = rider, x, y
        self.state = "coming"
        self.cab = None
        self.since = 0
        self.gave_up = []

    def take(self, cab, now):
        self.since = now if self.cab is None else self.since
        self.cab, self.state = cab, "coming"
        cab.free = False

    def end(self, state):
        self.state = state
        self.cab.free = True

    def cancel_fee(self, now):
        if self.state == "waiting":
            return 50
        return 30 if now - self.since > 120 else 0


class CabService:
    def __init__(self, rule):
        self._rule = rule
        self._cabs = {}
        self._trips = []
        self._owed = {}

    def add_cab(self, cab, x, y):
        if cab in self._cabs:
            return False
        self._cabs[cab] = Cab(cab, x, y)
        return True

    def request(self, rider, x, y, now):
        if any(t.rider == rider and t.state in ("coming", "waiting", "riding") for t in self._trips):
            return 0
        trip = Trip(rider, x, y)
        if not self._find_cab(trip, now):
            return 0
        self._trips.append(trip)
        return len(self._trips)

    def arrive(self, trip):
        found = self._trip(trip, "coming")
        if found is None:
            return False
        found.state = "waiting"
        found.cab.stand_at(found.x, found.y)
        return True

    def start(self, trip):
        found = self._trip(trip, "waiting")
        if found is None:
            return False
        found.state = "riding"
        return True

    def finish(self, trip, x, y):
        found = self._trip(trip, "riding")
        if found is None:
            return -1
        found.end("finished")
        found.cab.stand_at(x, y)
        found.cab.trips += 1
        return 40 + 12 * (abs(found.x - x) + abs(found.y - y)) + self._owed.pop(found.rider, 0)

    def cancel(self, trip, now):
        found = self._trip(trip, "coming", "waiting")
        if found is None:
            return -1
        fee = found.cancel_fee(now)
        found.end("cancelled")
        self._owed[found.rider] = self.owes(found.rider) + fee
        return fee

    def give_up(self, trip, now):
        found = self._trip(trip, "coming", "waiting")
        if found is None:
            return False
        found.end("cancelled")
        found.gave_up.append(found.cab)
        self._find_cab(found, now)
        return True

    def show(self, trip):
        if trip > len(self._trips):
            return "unknown"
        found = self._trips[trip - 1]
        return f"{found.state} {found.cab.name}"

    def owes(self, rider):
        return self._owed.get(rider, 0)

    def _trip(self, number, *states):
        found = self._trips[number - 1] if number <= len(self._trips) else None
        return found if found and found.state in states else None

    def _find_cab(self, trip, now):
        cabs = [c for c in self._cabs.values() if c.free and c not in trip.gave_up]
        if not cabs:
            return False
        trip.take(min(cabs, key=lambda c: self._rule.score(c.distance(trip.x, trip.y), c.trips)), now)
        return True


# ---- The program around your classes. ----
class Near(MatchRule):
    def score(self, distance, trips):
        return distance


class Fair(MatchRule):
    def __init__(self, k):
        self.k = k

    def score(self, distance, trips):
        return distance + self.k * trips


def main():
    services = [CabService(Near())]
    service = services[0]
    for _ in range(int(input())):
        name, *rest = input().split()
        a = [int(x) if x.isdigit() else x for x in rest]
        if name in ("near", "fair"):
            service = CabService(Near() if name == "near" else Fair(a[0]))
            services.append(service)
        elif name == "use":
            service = services[a[0] - 1]
        elif name in ("cab", "arrive", "start", "giveup"):
            call = {"cab": service.add_cab, "giveup": service.give_up}.get(name) or getattr(service, name)
            print("yes" if call(*a) else "no")
        else:
            print(getattr(service, name)(*a))


main()
