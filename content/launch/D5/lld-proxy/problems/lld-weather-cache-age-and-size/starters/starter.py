class Weather:
    def report(self, city):
        raise NotImplementedError


class Clock:
    def now(self):
        raise NotImplementedError


class CachedWeather(Weather):
    def __init__(self, real, clock, max_age, max_size):
        pass  # TODO

    def report(self, city):
        return ""

    def forget(self, city):
        return False

    def cities(self):
        return []


# ---- The program around your classes. ----
class Minutes(Clock):
    def __init__(self):
        self.minute = 0

    def now(self):
        return self.minute


class Station(Weather):
    def __init__(self):
        self.works, self.degrees, self.log = True, {}, []

    def report(self, city):
        self.log.append(city)
        return f"{city}:{self.degrees.get(city, 0)}" if self.works else "down"


def main():
    clock, station, caches = Minutes(), Station(), {}
    for _ in range(int(input())):
        cmd, *a = input().split()
        if cmd == "cache":
            caches[a[0]] = CachedWeather(station, clock, int(a[1]), int(a[2]))
        elif cmd == "ask":
            print(caches[a[0]].report(a[1]))
        elif cmd == "forget":
            print("yes" if caches[a[0]].forget(a[1]) else "no")
        elif cmd == "cities":
            print(" ".join(caches[a[0]].cities()) or "-")
        elif cmd == "temp":
            station.degrees[a[0]] = int(a[1])
        elif cmd == "tick":
            clock.minute += int(a[0])
        elif cmd == "log":
            print(" ".join(station.log) or "-")
            station.log.clear()
        else:
            station.works = cmd == "up"


main()
