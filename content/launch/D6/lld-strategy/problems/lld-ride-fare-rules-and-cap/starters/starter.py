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
        pass  # TODO

    def price(self, ride):
        return 0


class PerMinute(Fare):
    def __init__(self, per_minute, least):
        pass

    def price(self, ride):
        return 0


class Surge(Fare):
    def __init__(self, fare, percent):
        pass

    def price(self, ride):
        return 0


class Capped(Fare):
    def __init__(self, fare, most):
        pass

    def price(self, ride):
        return 0


class HoursBetween(Condition):
    def __init__(self, start, end):
        pass

    def matches(self, ride):
        return False


class LongerThan(Condition):
    def __init__(self, km):
        pass

    def matches(self, ride):
        return False


class FareDesk:
    def __init__(self, usual):
        pass

    def add_rule(self, name, condition, fare):
        pass

    def drop_rule(self, name):
        return False

    def cap_rule(self, name, most):
        return False

    def charge(self, ride):
        return ""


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
