class Ticket:
    def __init__(self, start, end, day, seat, meal, passengers):
        self._trip = f"{start} {end} day {day} seat {seat} meal {meal}"
        self._passengers = list(passengers)

    def show(self):
        return f"{self._trip} for {' '.join(self._passengers) or '-'}"


class FromStep:
    def leave_from(self, city):
        return ToStep(city)


class ToStep(FromStep):
    def __init__(self, start):
        self._start = start

    def go_to(self, city):
        if city == self._start:
            raise ValueError("the trip must end in another city")
        return DateStep(self._start, city)


class DateStep(ToStep):
    def __init__(self, start, end):
        self._start, self._end = start, end

    def on_day(self, day):
        return OptionStep((self._start, self._end, day))


class OptionStep:
    def __init__(self, trip, seat="sleeper", meal="none", passengers=()):
        self._trip = trip
        self._seat, self._meal = seat, meal
        self._passengers = list(passengers)

    def seat(self, kind):
        return OptionStep(self._trip, kind, self._meal, self._passengers)

    def meal(self, kind):
        return OptionStep(self._trip, self._seat, kind, self._passengers)

    def passenger(self, name):
        return OptionStep(self._trip, self._seat, self._meal, self._passengers + [name])

    def build(self):
        return Ticket(*self._trip, self._seat, self._meal, self._passengers)


# ---- The program around your classes. ----
METHODS = {"leave": "leave_from", "go": "go_to", "day": "on_day", "ticket": "build"}


def main():
    steps = {s: FromStep() for s in "abcdef"}
    for _ in range(int(input())):
        name, s, *a = input().split()
        if name == "start":
            steps[s] = FromStep()
            continue
        method = getattr(steps[s], METHODS.get(name, name), None)
        try:
            if method is None:
                print("not-now")
            elif name == "ticket":
                print(method().show())
            else:
                steps[a[0]] = method(int(a[1]) if name == "day" else a[1])
        except ValueError:
            print("refused")


main()
