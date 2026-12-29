class Ticket:
    def valid_on(self, line):
        raise NotImplementedError


class Station:
    def __init__(self, name):
        pass  # TODO

    def name(self):
        return ""

    def lines(self):
        return []


class Line:
    def __init__(self, name):
        pass

    def name(self):
        return ""

    def add_station(self, station):
        return False

    def remove_station(self, station):
        return False

    def stations(self):
        return []


class Planner:
    def route(self, start, end, ticket):
        return []

    def reach(self, start, changes, ticket):
        return []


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
