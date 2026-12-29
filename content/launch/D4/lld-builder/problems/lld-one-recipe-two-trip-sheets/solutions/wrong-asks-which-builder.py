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
    LONG_RIDE = 300

    def __init__(self, home):
        self._home = home

    def plan(self, stops, back_km, builder):
        if not stops:
            return
        here = self._home
        for stop in stops:
            self._ride(here, stop.city, stop.km, builder)
            if stop.nights > 0:
                builder.stay(stop.city, stop.nights)
            else:
                builder.meal(stop.city)
            here = stop.city
        self._ride(here, self._home, back_km, builder)

    def _ride(self, start, end, km, builder):
        builder.travel(start, end, km)
        if km > self.LONG_RIDE and isinstance(builder, (TextPlanBuilder, CostSheetBuilder)):
            builder.meal("highway")


class TextPlanBuilder(TripBuilder):
    def __init__(self):
        self._day = 1
        self._lines = []

    def travel(self, start, end, km):
        self._lines.append(f"day {self._day} ride {start} {end} {km}")

    def stay(self, city, nights):
        self._lines.append(f"day {self._day} stay {city} {nights}")
        self._day += nights

    def meal(self, place):
        self._lines.append(f"day {self._day} meal {place}")

    def lines(self):
        return list(self._lines)


class CostSheetBuilder(TripBuilder):
    def __init__(self, per_km, per_night, per_meal):
        self._per_km, self._per_night, self._per_meal = per_km, per_night, per_meal
        self._total = 0

    def travel(self, start, end, km):
        self._total += km * self._per_km

    def stay(self, city, nights):
        paid = nights - 1 if nights >= 3 else nights
        self._total += paid * self._per_night

    def meal(self, place):
        self._total += self._per_meal

    def total(self):
        return self._total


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
