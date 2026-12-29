class Route:
    def __init__(self, name, minutes, rupees, changes):
        self.name, self.minutes = name, minutes
        self.rupees, self.changes = rupees, changes


class RouteChoice:
    def pick(self, routes):
        raise NotImplementedError


class Fastest(RouteChoice):
    def pick(self, routes):
        return None  # TODO


class Cheapest(RouteChoice):
    def pick(self, routes):
        return None


class FewestChanges(RouteChoice):
    def pick(self, routes):
        return None


class Planner:
    def __init__(self, choice):
        pass

    def add_route(self, route):
        return False

    def close_route(self, name):
        return False

    def set_choice(self, choice):
        pass

    def best(self):
        return ""


# ---- The program around your classes. ----
class Within(RouteChoice):
    def __init__(self, limit):
        self.limit = limit

    def pick(self, routes):
        first = routes[0]
        routes[:] = [r for r in routes if r.rupees <= self.limit]
        return min(routes, key=lambda r: r.minutes, default=first)


def main():
    planner = Planner(Fastest())
    kinds = {"fastest": Fastest, "cheapest": Cheapest, "fewest": FewestChanges}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "add":
            route = Route(a[0], int(a[1]), int(a[2]), int(a[3]))
            print("added" if planner.add_route(route) else "taken")
        elif name == "close":
            print("closed" if planner.close_route(a[0]) else "unknown")
        elif name == "best":
            print(planner.best())
        else:
            planner.set_choice(Within(int(a[0])) if name == "within" else kinds[name]())


main()
