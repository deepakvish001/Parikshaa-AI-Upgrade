class Ticket:
    def valid_on(self, line):
        raise NotImplementedError


class Station:
    def __init__(self, name):
        self._name = name
        self._lines = []

    def name(self):
        return self._name

    def lines(self):
        return list(self._lines)

    def _join(self, line):  # only for Line
        self._lines.append(line)

    def _quit(self, line):  # only for Line
        self._lines.remove(line)


class Line:
    def __init__(self, name):
        self._name = name
        self._stations = []

    def name(self):
        return self._name

    def add_station(self, station):
        if station in self._stations:
            return False
        self._stations.append(station)
        station._join(self)
        return True

    def remove_station(self, station):
        if station not in self._stations:
            return False
        self._stations.remove(station)
        station._quit(self)
        return True

    def stations(self):
        return list(self._stations)


class Ride:
    """One line of a trip, and the ride before it."""

    def __init__(self, line, before):
        self.line, self.before = line, before
        self.changes = 0 if before is None else before.changes + 1


class Planner:
    def __init__(self):
        self._known = {}

    def route(self, start, end, ticket):
        key = (start.name(), end.name())
        if key not in self._known:
            self._known[key] = self._search(start, end, ticket)
        return self._known[key]

    def _search(self, start, end, ticket):
        if start is end:
            return []
        for ride in self._rides(start, ticket):
            if end in ride.line.stations():
                trip = []
                while ride is not None:
                    trip.append(ride.line)
                    ride = ride.before
                return trip[::-1]
        return []

    def reach(self, start, changes, ticket):
        found = set()
        for ride in self._rides(start, ticket):
            if ride.changes <= changes:
                found.update(ride.line.stations())
        found.discard(start)
        return sorted(found, key=lambda s: s.name())

    def _rides(self, start, ticket):
        """Every line that can be used, fewest changes first, then by the names on the way."""
        rides, seen = [], set()

        def board(stations, before):
            new = {line for s in stations for line in s.lines() if line not in seen and ticket.valid_on(line)}
            seen.update(new)
            rides.extend(Ride(line, before) for line in sorted(new, key=lambda x: x.name()))

        board([start], None)
        for ride in rides:  # grows while we walk
            board(ride.line.stations(), ride)
        return rides


# ---- The program around your classes. ----
class BanList(Ticket):
    def __init__(self):
        self.banned = set()

    def valid_on(self, line):
        return line.name() not in self.banned


class City:
    def __init__(self):
        self.all_lines, self.all_stations, self.ticket = {}, {}, BanList()

    def line(self, name):
        if name not in self.all_lines:
            self.all_lines[name] = Line(name)
        return self.all_lines[name]

    def station(self, name):
        if name not in self.all_stations:
            self.all_stations[name] = Station(name)
        return self.all_stations[name]


def main():
    planner = Planner()
    cities = {"main": City()}
    city = cities["main"]
    for _ in range(int(input())):
        what, a, *b = input().split()
        if what == "map":
            city = cities.setdefault(a, City())
        elif what == "ban":
            city.ticket.banned.add(a)
        elif what == "allow":
            city.ticket.banned.discard(a)
        elif what == "add":
            print("yes" if city.line(a).add_station(city.station(b[0])) else "no")
        elif what == "remove":
            print("yes" if city.line(a).remove_station(city.station(b[0])) else "no")
        else:
            if what == "stations":
                found = city.line(a).stations()
            elif what == "lines":
                found = city.station(a).lines()
            elif what == "route":
                found = planner.route(city.station(a), city.station(b[0]), city.ticket)
            else:
                found = planner.reach(city.station(a), int(b[0]), city.ticket)
            print(" ".join(x.name() for x in found) or "-")


main()
