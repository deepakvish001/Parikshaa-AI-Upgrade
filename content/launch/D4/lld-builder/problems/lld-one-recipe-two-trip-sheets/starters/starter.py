class Stop:
    def __init__(self, city, km, nights):
        self.city, self.km, self.nights = city, km, nights


class TripBuilder:
    def travel(self, start, end, km):
        raise NotImplementedError

    def stay(self, city, nights):
        raise NotImplementedError

    def meal(self, place):
        raise NotImplementedError


class TripDirector:
    def __init__(self, home):
        pass  # TODO

    def plan(self, stops, back_km, builder):
        pass


class TextPlanBuilder(TripBuilder):
    def travel(self, start, end, km):
        pass

    def stay(self, city, nights):
        pass

    def meal(self, place):
        pass

    def lines(self):
        return []


class CostSheetBuilder(TripBuilder):
    def __init__(self, per_km, per_night, per_meal):
        pass

    def travel(self, start, end, km):
        pass

    def stay(self, city, nights):
        pass

    def meal(self, place):
        pass

    def total(self):
        return 0


# ---- The program around your classes. ----
class CallNames(TripBuilder):
    def __init__(self):
        self.names = []

    def travel(self, start, end, km):
        self.names.append("travel")

    def stay(self, city, nights):
        self.names.append("stay")

    def meal(self, place):
        self.names.append("meal")


class Both(TripBuilder):
    def __init__(self, first, second):
        self.all = [first, second]

    def travel(self, start, end, km):
        for b in self.all:
            b.travel(start, end, km)

    def stay(self, city, nights):
        for b in self.all:
            b.stay(city, nights)

    def meal(self, place):
        for b in self.all:
            b.meal(place)


def main():
    director, stops = TripDirector("pune"), []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "home":
            director = TripDirector(a[0])
        elif name == "stop":
            stops.append(Stop(a[0], int(a[1]), int(a[2])))
        elif name == "clear":
            stops.clear()
        else:
            back, *prices = map(int, a)
            text = TextPlanBuilder()
            if name == "calls":
                calls = CallNames()
                director.plan(stops, back, calls)
                print(" ".join(calls.names) or "-")
            elif name in ("cost", "both"):
                cost = CostSheetBuilder(*prices)
                director.plan(stops, back, cost if name == "cost" else Both(text, cost))
                print(cost.total() if name == "cost" else f"{len(text.lines())} {cost.total()}")
            else:
                director.plan(stops, back, text)
                if name == "twice":
                    text.lines().append("scribble")
                    director.plan(stops, back, text)
                print("\n".join(text.lines()) or "-")


main()
