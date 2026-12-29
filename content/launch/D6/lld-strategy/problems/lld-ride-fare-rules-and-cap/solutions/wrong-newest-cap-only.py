class Ride:
    def __init__(self, km, minutes, hour, area):
        self.km, self.minutes, self.hour, self.area = km, minutes, hour, area


class Fare:
    def price(self, ride):
        raise NotImplementedError


class Condition:
    def matches(self, ride):
        raise NotImplementedError


class PerKm(Fare):
    def __init__(self, base, per_km):
        self._base, self._per_km = base, per_km

    def price(self, ride):
        return self._base + ride.km * self._per_km


class PerMinute(Fare):
    def __init__(self, per_minute, least):
        self._per_minute, self._least = per_minute, least

    def price(self, ride):
        return max(self._least, ride.minutes * self._per_minute)


class Surge(Fare):
    def __init__(self, fare, percent):
        self._fare, self._percent = fare, percent

    def price(self, ride):
        inner = self._fare.price(ride)
        return inner + inner * self._percent // 100


class Capped(Fare):
    def __init__(self, fare, most):
        self._fare, self._most = fare, most

    def price(self, ride):
        return min(self._most, self._fare.price(ride))


class HoursBetween(Condition):
    def __init__(self, start, end):
        self._start, self._end = start, end

    def matches(self, ride):
        if self._start < self._end:
            return self._start <= ride.hour < self._end
        return ride.hour >= self._start or ride.hour < self._end


class LongerThan(Condition):
    def __init__(self, km):
        self._km = km

    def matches(self, ride):
        return ride.km > self._km


class FareDesk:
    def __init__(self, usual):
        self._usual = usual
        self._rules = {}

    def add_rule(self, name, condition, fare):
        self._rules[name] = (condition, fare)

    def drop_rule(self, name):
        return self._rules.pop(name, None) is not None

    def cap_rule(self, name, most):
        if name not in self._rules:
            return False
        condition, fare = self._rules[name]
        inner = fare._fare if isinstance(fare, Capped) else fare
        self._rules[name] = (condition, Capped(inner, most))
        return True

    def charge(self, ride):
        for name, (condition, fare) in self._rules.items():
            if condition.matches(ride):
                return f"{name} {fare.price(ride)}"
        return f"usual {self._usual.price(ride)}"


# ---- The program around your classes. ----
class RoundUp(Fare):
    def __init__(self, fare, step):
        self.fare, self.step = fare, step

    def price(self, ride):
        return (self.fare.price(ride) + self.step - 1) // self.step * self.step


class InArea(Condition):
    def __init__(self, area):
        self.area = area

    def matches(self, ride):
        return ride.area == self.area


def main():
    shelf, desk = {}, None
    plain = {"km": PerKm, "minute": PerMinute}
    around = {"surge": Surge, "cap": Capped, "round": RoundUp}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "fare":
            if a[1] in plain:
                shelf[a[0]] = plain[a[1]](int(a[2]), int(a[3]))
            else:
                shelf[a[0]] = around[a[1]](shelf[a[2]], int(a[3]))
        elif name == "desk":
            desk = FareDesk(shelf[a[0]])
        elif name == "rule":
            if a[2] == "hours":
                condition = HoursBetween(int(a[3]), int(a[4]))
            else:
                condition = LongerThan(int(a[3])) if a[2] == "longer" else InArea(a[3])
            desk.add_rule(a[0], condition, shelf[a[1]])
        elif name == "drop":
            print("dropped" if desk.drop_rule(a[0]) else "unknown")
        elif name == "cap":
            print("capped" if desk.cap_rule(a[0], int(a[1])) else "unknown")
        else:
            print(desk.charge(Ride(int(a[0]), int(a[1]), int(a[2]), a[3])))


main()
