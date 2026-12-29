class Route:
    def __init__(self, name, minutes, rupees, changes):
        self.name, self.minutes = name, minutes
        self.rupees, self.changes = rupees, changes


class RouteChoice:
    def pick(self, routes):
        raise NotImplementedError


class Fastest(RouteChoice):
    def pick(self, routes):
        return min(routes, key=lambda r: r.minutes)


class Cheapest(RouteChoice):
    def pick(self, routes):
        return min(routes, key=lambda r: r.rupees)


class FewestChanges(RouteChoice):
    def pick(self, routes):
        return min(routes, key=lambda r: r.changes)


class Planner:
    def __init__(self, choice):
        self._choice = choice
        self._routes = {}

    def add_route(self, route):
        if route.name in self._routes:
            return False
        self._routes[route.name] = route
        return True

    def close_route(self, name):
        return self._routes.pop(name, None) is not None

    def set_choice(self, choice):
        self._choice = choice

    def best(self):
        if not self._routes:
            return "none"
        field = "minutes"
        if isinstance(self._choice, Cheapest):
            field = "rupees"
        elif isinstance(self._choice, FewestChanges):
            field = "changes"
        return min(self._routes.values(), key=lambda r: getattr(r, field)).name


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
