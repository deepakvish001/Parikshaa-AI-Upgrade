class Route:
    def __init__(self, stops):
        self._stops = tuple(stops)

    def stops(self):
        return list(self._stops)

    def with_stop(self, stop):
        return Route([*self._stops, stop])

    def reversed(self):
        return Route(self._stops[::-1])

    def __eq__(self, other):
        return isinstance(other, Route) and sorted(self._stops) == sorted(other._stops)

    def __hash__(self):
        return hash(tuple(sorted(self._stops)))


# ---- The program around your classes. ----
def main():
    routes, fares, buffer = {}, {}, []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "make":
            buffer.clear()
            buffer.extend(a[2:])
            routes[a[0]] = Route(buffer)
        elif name == "extend":
            routes[a[0]] = routes[a[1]].with_stop(a[2])
        elif name == "back":
            routes[a[0]] = routes[a[1]].reversed()
        elif name == "stops":
            stops = routes[a[0]].stops()
            print(*stops)
            stops.clear()
        elif name == "same":
            print("yes" if routes[a[0]] == routes[a[1]] else "no")
        elif name == "fare":
            fares[routes[a[0]]] = int(a[1])
        elif name == "ask":
            print(fares.get(routes[a[0]], "none"))
        else:
            print(len(fares))


main()
