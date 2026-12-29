class Ticket:
    def __init__(self, start, end, day, seat, meal, passengers):
        self._trip = f"{start} {end} day {day} seat {seat} meal {meal}"
        self._passengers = list(passengers)

    def show(self):
        return f"{self._trip} for {' '.join(self._passengers) or '-'}"


class FromStep:
    def leave_from(self, city):
        return ToStep()  # TODO


class ToStep:
    def go_to(self, city):
        return DateStep()


class DateStep:
    def on_day(self, day):
        return OptionStep()


class OptionStep:
    def seat(self, kind):
        return self

    def meal(self, kind):
        return self

    def passenger(self, name):
        return self

    def build(self):
        return Ticket("", "", 0, "", "", [])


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
